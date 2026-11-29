import { NextRequest, NextResponse } from "next/server";

import { getTrimmedEnv } from "@/lib/env-utils";
import { serializeError } from "@/lib/error-utils";
import { verifyNewsletterToken } from "@/lib/newsletter-token";

/**
 * One-click unsubscribe.
 *
 * Removes the address from the "Wappkit Updates" list but keeps the contact
 * record, so a future accidental re-subscribe does not create duplicates and so
 * we retain no mailing relationship while not losing the fact that this address
 * opted out (Brevo records the unlink).
 */

const LIST_ID = 7;

async function removeFromList(email: string) {
  const apiKey = getTrimmedEnv("BREVO_API_KEY");
  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured");
  }

  const res = await fetch(
    `https://api.brevo.com/v3/contacts/${encodeURIComponent(email)}`,
    {
      method: "PUT",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ unlinkListIds: [LIST_ID] }),
      cache: "no-store",
    },
  );

  // 204 = updated. 404 = the address is not a contact at all, which from the
  // reader's point of view means "you are not on the list" - also success.
  if (res.status === 204 || res.status === 404) {
    return;
  }

  const detail = await res.text();
  throw new Error(`Brevo rejected the unsubscribe (${res.status}): ${detail.slice(0, 200)}`);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as { token?: string } | null;
    const token = body?.token ?? request.nextUrl.searchParams.get("token");
    const verified = verifyNewsletterToken(token, "unsubscribe");

    if (!verified.ok) {
      const message =
        verified.reason === "expired"
          ? "That unsubscribe link has expired. Reply to any email from us and we will remove you."
          : "That unsubscribe link is not valid.";
      return NextResponse.json({ ok: false, message }, { status: 400 });
    }

    await removeFromList(verified.email);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Newsletter unsubscribe failed:", serializeError(error));
    return NextResponse.json(
      { ok: false, message: "Could not unsubscribe right now. Try again later." },
      { status: 500 },
    );
  }
}