import { NextRequest, NextResponse } from "next/server";

import { getTrimmedEnv } from "@/lib/env-utils";
import { serializeError } from "@/lib/error-utils";
import { sendWelcomeEmail } from "@/lib/newsletter-email";
import { createNewsletterToken, newsletterLink, verifyNewsletterToken } from "@/lib/newsletter-token";

/**
 * Newsletter signup, step 2: confirm the token and only now join the list.
 *
 * Called from the /subscribe/confirmed page with the token from the email link.
 * Being a POST from the page (rather than the link targeting this route
 * directly) keeps mail scanners from confirming subscriptions by prefetching
 * the URL - a well-known problem with GET-based confirm links.
 */

const LIST_ID = 7; // "Wappkit Updates"

async function addToList(email: string) {
  const apiKey = getTrimmedEnv("BREVO_API_KEY");
  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured");
  }

  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      email,
      listIds: [LIST_ID],
      updateEnabled: true,
    }),
    cache: "no-store",
  });

  // 201 created, 204 already existed and updated. Both mean "is on the list".
  if (res.status === 201 || res.status === 204) {
    return;
  }

  const detail = await res.text();
  throw new Error(`Brevo rejected the contact (${res.status}): ${detail.slice(0, 200)}`);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => null)) as { token?: string } | null;
    const token = body?.token ?? request.nextUrl.searchParams.get("token");
    const verified = verifyNewsletterToken(token, "confirm");

    if (!verified.ok) {
      const message =
        verified.reason === "expired"
          ? "That confirmation link has expired. Please sign up again."
          : "That confirmation link is not valid. Please sign up again.";
      return NextResponse.json({ ok: false, message }, { status: 400 });
    }

    await addToList(verified.email);

    // Welcome mail carries its own unsubscribe link so every message the reader
    // receives has a one-click way out.
    const unsubscribeToken = createNewsletterToken(verified.email, "unsubscribe");
    const unsubscribeUrl = newsletterLink("/unsubscribe", unsubscribeToken);
    try {
      await sendWelcomeEmail(verified.email, unsubscribeUrl);
    } catch (mailError) {
      // The subscription itself succeeded; a failed welcome mail must not turn
      // a real signup into an error the reader sees.
      console.error("Welcome email failed:", serializeError(mailError));
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Newsletter confirm failed:", serializeError(error));
    return NextResponse.json(
      { ok: false, message: "Could not confirm right now. Try again later." },
      { status: 500 },
    );
  }
}