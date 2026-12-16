import Link from "next/link";

import {
  MarketingCard,
  MarketingHero,
  MarketingPageShell,
  MarketingSectionIntro,
} from "@/components/marketing/page-shell";
import { ShadowbanChecker } from "@/components/tools/shadowban-checker";
import { constructMetadata } from "@/lib/utils";

const PAGE_PATH = "/tools/reddit-shadowban-checker";

export const metadata = constructMetadata({
  title: "Reddit Shadowban Checker — Free, No Login | Wappkit",
  description:
    "Free Reddit shadowban checker: enter a username to see if the profile is visible to logged-out visitors. Plus how to tell a shadowban from a removed post, and how to appeal.",
  canonical: PAGE_PATH,
});

const faq = [
  {
    q: "How does this Reddit shadowban check work?",
    a: "It asks Reddit for the public profile of the username, the same way a logged-out visitor would. A shadowbanned account looks normal to its owner but returns “page not found” to everyone else.",
  },
  {
    q: "My profile is visible but my posts disappear. Am I shadowbanned?",
    a: "No. That is usually a subreddit-level filter: AutoModerator rules, karma or account-age minimums, or a moderator removal. Open the post in a logged-out window to see if it is visible.",
  },
  {
    q: "How do I fix a Reddit shadowban?",
    a: "Submit an appeal at reddit.com/appeal, explain what happened briefly, and stop posting links until it is resolved. New accounts that post links quickly are flagged most often.",
  },
  {
    q: "Is this checker free and private?",
    a: "Yes. There is no login and no limit. The request goes from your browser to Reddit; Wappkit does not store the usernames you check.",
  },
];

export default function RedditShadowbanCheckerPage() {
  return (
    <MarketingPageShell>
      <MarketingHero
        eyebrow="Free Reddit tool"
        title="Reddit Shadowban Checker"
        description="Enter a Reddit username to check if the account is shadowbanned — whether its profile is visible to people who are not logged in. Free, no login."
      >
        <ShadowbanChecker />
      </MarketingHero>

      <section className="mt-12 grid gap-6 md:grid-cols-3">
        <MarketingCard>
          <h2 className="text-lg font-semibold">Shadowban</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Site-wide. Your profile and every post are hidden from others. This
            checker detects it.
          </p>
        </MarketingCard>
        <MarketingCard>
          <h2 className="text-lg font-semibold">Subreddit filter</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            One community hides your posts (AutoModerator, karma or age rules).
            Your profile still shows up.
          </p>
        </MarketingCard>
        <MarketingCard>
          <h2 className="text-lg font-semibold">Removed post</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            A moderator removed a single post. Check it in a logged-out window.
          </p>
        </MarketingCard>
      </section>

      <section className="mt-12">
        <MarketingSectionIntro
          eyebrow="FAQ"
          title="Reddit shadowban check: common questions"
        />
        <div className="mt-6 space-y-4">
          {faq.map((f) => (
            <MarketingCard key={f.q} tone="soft">
              <h3 className="font-semibold">{f.q}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{f.a}</p>
            </MarketingCard>
          ))}
        </div>
      </section>

      <MarketingCard tone="warm" className="mt-12">
        <p className="text-base leading-7">
          Full walkthrough with screenshots:{" "}
          <Link className="underline" href="/blog/reddit-shadowban-check-fix-2025">
            how to check and fix a Reddit shadowban
          </Link>
          . Want to find subreddits where new accounts can post safely?{" "}
          <Link className="underline" href="/tools/reddit-toolbox">
            Reddit Toolbox
          </Link>{" "}
          shows karma and activity per community.
        </p>
      </MarketingCard>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </MarketingPageShell>
  );
}

