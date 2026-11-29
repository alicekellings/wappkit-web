import { Suspense } from "react";

import { constructMetadata } from "@/lib/utils";
import { MarketingCard, MarketingPageShell } from "@/components/marketing/page-shell";

import { UnsubscribeClient } from "./unsubscribe-client";

export const metadata = constructMetadata({
  title: "Unsubscribe | Wappkit",
  description: "Remove your address from Wappkit email updates.",
  noIndex: true,
});

export default function UnsubscribePage() {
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
          <UnsubscribeClient />
        </Suspense>
      </section>
    </MarketingPageShell>
  );
}