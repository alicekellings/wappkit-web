import { getTrimmedEnv } from "@/lib/env-utils";

/**
 * Newsletter email delivery through Brevo's transactional endpoint.
 *
 * Transactional (not campaign) because a confirmation mail is a response to a
 * specific action, and because campaign sends require a draft/review cycle that
 * has no place in a signup request.
 */

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";
const FROM = { name: "Wappkit", email: "support@wappkit.com" };

function wrap(title: string, bodyHtml: string) {
  return `<!doctype html>
<html><body style="margin:0;padding:0;background:#f6f4f1">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f4f1">
<tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:18px;padding:32px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#111111;line-height:1.6">
<tr><td>
<p style="margin:0 0 18px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#c2410c;font-weight:600">Wappkit</p>
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.3;font-weight:700">${title}</h1>
${bodyHtml}
</td></tr>
</table>
</td></tr>
</table>
</body></html>`;
}

const BUTTON = (href: string, label: string) =>
  `<p style="margin:26px 0"><a href="${href}" style="display:inline-block;background:#111111;color:#ffffff;padding:14px 26px;border-radius:999px;text-decoration:none;font-weight:600;font-size:15px">${label}</a></p>`;

async function send(subject: string, html: string, to: string) {
  const apiKey = getTrimmedEnv("BREVO_API_KEY");
  if (!apiKey) {
    throw new Error("BREVO_API_KEY is not configured");
  }

  const res = await fetch(BREVO_ENDPOINT, {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: FROM,
      replyTo: FROM,
      to: [{ email: to }],
      subject,
      htmlContent: html,
      // Keep headers minimal; Brevo adds the List-Unsubscribe header itself for
      // campaign sends, and for transactional we put the link in the body.
      tags: ["newsletter"],
    }),
    cache: "no-store",
  });

  if (res.status !== 201 && res.status !== 202) {
    const detail = await res.text();
    throw new Error(`Brevo rejected the message (${res.status}): ${detail.slice(0, 300)}`);
  }
}

export async function sendConfirmationEmail(email: string, confirmUrl: string) {
  const html = wrap(
    "One click and you are in",
    `<p style="margin:0 0 14px;font-size:15px">Thanks for signing up. Please confirm your email address so we know this is really you.</p>
${BUTTON(confirmUrl, "Confirm my subscription")}
<p style="margin:0 0 14px;font-size:15px">What you will get: occasional notes when Wappkit ships a new tool for Reddit research, plus the workflow behind it. A handful of emails a year, not a weekly newsletter.</p>
<p style="margin:0 0 14px;font-size:15px">What you will not get: no advertising, no list sharing, no account requirement.</p>
<p style="margin:0;font-size:13px;color:#666666">If you did not ask for this, ignore this email. Without the confirmation click nothing is added to any list and you will not hear from us again.</p>`,
  );
  await send("Confirm your Wappkit subscription", html, email);
}

export async function sendWelcomeEmail(email: string, unsubscribeUrl: string) {
  const html = wrap(
    "You're in",
    `<p style="margin:0 0 14px;font-size:15px">Your email is confirmed. This is the only message you will get until there is something worth saying.</p>
<p style="margin:0 0 14px;font-size:15px">We write when Wappkit ships a tool that helps you research Reddit faster, or when we publish a workflow that saves you a step. A handful of emails a year.</p>
<p style="margin:0 0 14px;font-size:15px">In the meantime, the free tools are here: <a href="https://www.wappkit.com/tools" style="color:#c2410c">wappkit.com/tools</a></p>
<p style="margin:24px 0 0;font-size:13px;color:#666666">Changed your mind? <a href="${unsubscribeUrl}" style="color:#666666">Unsubscribe in one click</a>.</p>`,
  );
  await send("You're subscribed to Wappkit", html, email);
}