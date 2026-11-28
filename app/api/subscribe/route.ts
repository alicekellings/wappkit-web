import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { getTrimmedEnv } from "@/lib/env-utils";
import { serializeError } from "@/lib/error-utils";

/**
 * Newsletter signup.
 *
 * Sends the address to Brevo and adds it to the "Wappkit Updates" list. This is
 * the only durable asset the site builds: a search visitor who leaves is gone,
 * a subscriber can be reached again.
 *
 * Two anti-abuse measures, both deliberately quiet:
 * - a honeypot field (`company`) that humans never fill; if it is present the
 *   call returns success without touching Brevo, so bots get no signal
 * - a per-IP daily cap stored in Upstash, so a script cannot add thousands of
 *   junk addresses and burn the free-tier sending quota
 */

const LIST_ID = 7; // "Wappkit Updates"
const CONFIRMATION_TEMPLATE_ID = 6; // "Wappkit — Subscribe confirmation"

const subscribeSchema = z.object({
  email: z.string().trim().email().max(254),
  source: z.string().trim().max(64).optional(),
  // Honeypot. Real users never see it, but browser autofill does sometimes
  // target fields named "company" - so this must NOT reject on length here.
  // A filled value is handled silently in the handler below instead.
  company: z.string().optional(),
});

function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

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

/** Returns true when this IP has already used up its daily allowance. */
async function overDailyLimit(ip: string) {
  const key = `wappkit:subscribe:${ip}`;
  const count = await upstash(["INCR", key]);
  if (typeof count !== "number") return false; // fail open: never block a real signup
  if (count === 1) {
    await upstash(["EXPIRE", key, "86400"]);
  }
  return count > 5;
}

async function sendConfirmation(email: string, source: string) {
  const apiKey = getTrimmedEnv("BREVO_API_KEY");
  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured");
  }

  // Double opt-in: Brevo sends the confirmation mail and only adds the address
  // to the list after the recipient clicks the link. An address that is typed
  // in by someone else therefore never gets subscribed, which also protects the
  // sending domain's reputation.
  const res = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      email,
      templateId: CONFIRMATION_TEMPLATE_ID,
      redirectionUrl: "https://www.wappkit.com/subscribe/confirmed",
      includeListIds: [LIST_ID],
      attributes: { SOURCE: source },
    }),
    cache: "no-store",
  });

  // 201 = confirmation mail queued. Brevo answers 400 with
  // "Contacts already in list" when the address is already a confirmed member;
  // from the visitor's point of view that is still success, and saying anything
  // else would leak whether an address is on the list.
  if (res.status === 201 || res.status === 204) {
    return;
  }

  const detail = await res.text();
  if (/already in list|already exists/i.test(detail)) {
    return;
  }

  throw new Error(`Brevo rejected the confirmation (${res.status}): ${detail.slice(0, 200)}`);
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

    const { email, source, company } = parsed.data;

    // Honeypot hit: pretend it worked, do nothing.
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

    await sendConfirmation(normalizeEmail(email), (source ?? "site").slice(0, 64));

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Newsletter subscribe failed:", serializeError(error));
    return NextResponse.json(
      { ok: false, message: "Could not subscribe right now. Try again later." },
      { status: 500 },
    );
  }
}