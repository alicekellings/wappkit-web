import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { getTrimmedEnv } from "@/lib/env-utils";
import { serializeError } from "@/lib/error-utils";
import { sendConfirmationEmail } from "@/lib/newsletter-email";
import { createNewsletterToken, newsletterLink } from "@/lib/newsletter-token";

/**
 * Newsletter signup, step 1: send a confirmation link.
 *
 * The address is NOT added to any list here. It enters "Wappkit Updates" only
 * when the confirmation link is opened (see /api/subscribe/confirm), which
 * means an address typed in by someone else never gets subscribed and the
 * sending domain only mails people who asked for it.
 *
 * Two anti-abuse measures, both deliberately quiet:
 * - a honeypot field ("company") that humans never fill; if present the call
 *   returns success without sending anything, so bots learn nothing
 * - a per-IP daily cap in Upstash so a script cannot burn the sending quota
 */

const DAILY_CAP = 5;

const subscribeSchema = z.object({
  email: z.string().trim().email().max(254),
  source: z.string().trim().max(64).optional(),
  // Browser autofill sometimes targets fields named "company", so this must not
  // reject on length here; a filled value is handled silently below.
  company: z.string().optional(),
});

async function upstash(command: string[]) {
  const url = getTrimmedEnv("UPSTASH_REDIS_REST_URL");
  const token = getTrimmedEnv("UPSTASH_REDIS_REST_TOKEN");
  if (!url || !token) return null;

  const res = await fetch(`${url}/${command.map(encodeURIComponent).join("/")}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { result?: unknown };
  return data.result;
}

/** True when this IP has used up its daily allowance. Fails open on error. */
async function overDailyLimit(ip: string) {
  const key = `wappkit:subscribe:${ip}`;
  const count = await upstash(["INCR", key]);
  if (typeof count !== "number") return false;
  if (count === 1) {
    await upstash(["EXPIRE", key, "86400"]);
  }
  return count > DAILY_CAP;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = subscribeSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: "Enter a valid email address." },
        { status: 400 },
      );
    }

    const { email, company } = parsed.data;

    // Honeypot hit: pretend it worked, send nothing.
    if (company) {
      return NextResponse.json({ ok: true });
    }

    const ip =
      request.headers.get("cf-connecting-ip") ??
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";

    if (await overDailyLimit(ip)) {
      return NextResponse.json(
        { ok: false, message: "Too many attempts. Try again tomorrow." },
        { status: 429 },
      );
    }

    const normalized = email.trim().toLowerCase();
    const token = createNewsletterToken(normalized, "confirm");
    const confirmUrl = newsletterLink("/subscribe/confirmed", token);

    await sendConfirmationEmail(normalized, confirmUrl);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Newsletter subscribe failed:", serializeError(error));
    return NextResponse.json(
      { ok: false, message: "Could not subscribe right now. Try again later." },
      { status: 500 },
    );
  }
}