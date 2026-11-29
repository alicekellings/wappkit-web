import { Suspense } from "react";

import { constructMetadata } from "@/lib/utils";
import { MarketingCard, MarketingPageShell } from "@/components/marketing/page-shell";

import { ConfirmClient } from "./confirm-client";

export const metadata = constructMetadata({
  title: "Subscription confirmed | Wappkit",
  description: "Your Wappkit email subscription is confirmed.",
  noIndex: true,
});

export default function SubscribeConfirmedPage() {
  return (
    <MarketingPageShell>
      <section className="mx-auto flex min-h-[60vh] max-w-2xl items-center">
        <Suspense
          fallback={
            <MarketingCard tone="soft" className="w-full p-8 md:p-10">
              <p className="text-sm text-muted-foreground">Loading...</p>
            </MarketingCard>
          }
        >
          <ConfirmClient />
        </Suspense>
      </section>
    </MarketingPageShell>
  );
}