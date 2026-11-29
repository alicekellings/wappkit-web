import crypto from "node:crypto";

import { getTrimmedEnv } from "@/lib/env-utils";

/**
 * Signed tokens for newsletter confirm and unsubscribe links.
 *
 * The token carries the address, the purpose and an expiry, signed with an
 * HMAC. Nothing is stored server-side: a token either verifies or it does not.
 * That keeps the flow working on a static-export site with no session store,
 * and it means an unsubscribe link keeps working forever (until its expiry)
 * without needing a database row per subscriber.
 */

export type NewsletterPurpose = "confirm" | "unsubscribe";

const CONFIRM_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days to click a confirmation
const UNSUBSCRIBE_TTL_SECONDS = 60 * 60 * 24 * 365 * 5; // unsubscribe links should not rot

function secret() {
  const value = getTrimmedEnv("NEWSLETTER_SECRET");
  if (!value) {
    throw new Error("NEWSLETTER_SECRET is not configured");
  }
  return value;
}

function b64url(input: Buffer) {
  return input
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function fromB64url(input: string) {
  return Buffer.from(input.replace(/-/g, "+").replace(/_/g, "/"), "base64");
}

function sign(payload: string) {
  return b64url(crypto.createHmac("sha256", secret()).update(payload).digest()).slice(0, 32);
}

export function createNewsletterToken(email: string, purpose: NewsletterPurpose) {
  const ttl = purpose === "confirm" ? CONFIRM_TTL_SECONDS : UNSUBSCRIBE_TTL_SECONDS;
  const body = {
    e: email.trim().toLowerCase(),
    p: purpose,
    x: Math.floor(Date.now() / 1000) + ttl,
  };
  const payload = b64url(Buffer.from(JSON.stringify(body), "utf8"));
  return `${payload}.${sign(payload)}`;
}

export type VerifiedToken =
  | { ok: true; email: string; purpose: NewsletterPurpose }
  | { ok: false; reason: "malformed" | "bad_signature" | "expired" | "wrong_purpose" | "not_configured" };

export function verifyNewsletterToken(
  token: string | null | undefined,
  expectedPurpose: NewsletterPurpose,
): VerifiedToken {
  if (!token || !token.includes(".")) {
    return { ok: false, reason: "malformed" };
  }

  const [payload, signature] = token.split(".");
  if (!payload || !signature) {
    return { ok: false, reason: "malformed" };
  }

  let expected: string;
  try {
    expected = sign(payload);
  } catch {
    return { ok: false, reason: "not_configured" };
  }

  // Constant-time compare so a token cannot be guessed byte by byte.
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, reason: "bad_signature" };
  }

  let body: { e?: string; p?: string; x?: number };
  try {
    body = JSON.parse(fromB64url(payload).toString("utf8"));
  } catch {
    return { ok: false, reason: "malformed" };
  }

  if (!body.e || !body.p || typeof body.x !== "number") {
    return { ok: false, reason: "malformed" };
  }
  if (body.p !== expectedPurpose) {
    return { ok: false, reason: "wrong_purpose" };
  }
  if (body.x * 1000 < Date.now()) {
    return { ok: false, reason: "expired" };
  }

  return { ok: true, email: body.e, purpose: body.p as NewsletterPurpose };
}

/** Absolute link helper so the same route works from server code only. */
export function newsletterLink(path: string, token: string) {
  return `https://www.wappkit.com${path}?token=${encodeURIComponent(token)}`;
}