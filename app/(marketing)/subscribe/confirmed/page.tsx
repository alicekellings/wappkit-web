import Link from "next/link";

import { constructMetadata } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MarketingCard, MarketingPageShell } from "@/components/marketing/page-shell";

/**
 * Landing page for the Brevo double opt-in redirect.
 *
 * Brevo sends the visitor here only after the confirmation link is clicked, so
 * by the time anyone sees this page the subscription is already active. The page
 * stays static (no query handling) because the site is a static export; it just
 * tells the reader what happens next and how to leave.
 */
export const metadata = constructMetadata({
  title: "Subscription confirmed | Wappkit",
  description: "Your Wappkit email subscription is confirmed.",
  noIndex: true,
});

export default function SubscribeConfirmedPage() {
  return (
    <MarketingPageShell>
      <section className="mx-auto flex min-h-[60vh] max-w-2xl items-center">
        <MarketingCard tone="soft" className="w-full p-8 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">
            Subscription confirmed
          </p>
          <h1 className="mt-4 font-heading text-3xl text-foreground">
            You&apos;re in.
          </h1>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Your email is confirmed. We will write when Wappkit ships something
            worth telling you about &mdash; a new tool for Reddit research, or a
            workflow that saves you a step. A handful of emails a year, not a
            weekly newsletter.
          </p>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Every message carries a one-click unsubscribe link, so leaving is as
            easy as joining.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/tools">
              <Button rounded="full">Browse the tools</Button>
            </Link>
            <Link href="/blog">
              <Button rounded="full" variant="outline">
                Read the blog
              </Button>
            </Link>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            Not sure why you are here? You can ignore this page &mdash; nothing
            else happens without your confirmation.
          </p>
        </MarketingCard>
      </section>
    </MarketingPageShell>
  );
}