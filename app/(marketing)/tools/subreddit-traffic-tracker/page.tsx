import Link from "next/link";

import {
  MarketingCard,
  MarketingHero,
  MarketingPageShell,
  MarketingSectionIntro,
} from "@/components/marketing/page-shell";
import { SubredditTrafficTracker } from "@/components/tools/subreddit-traffic-tracker";
import { constructMetadata } from "@/lib/utils";

const PAGE_PATH = "/tools/subreddit-traffic-tracker";

export const metadata = constructMetadata({
  title: "Subreddit Traffic Tracker - Compare Communities Free | Wappkit",
  description:
    "Free subreddit traffic tracker: list up to six subreddits, copy in their members and online counts, and rank them by the online-to-members ratio. No login.",
  canonical: PAGE_PATH,
});

const faq = [
  {
    q: "What counts as subreddit traffic here?",
    a: "Two numbers Reddit publishes for every public community: total subscribers, and how many accounts are online in it right now. You copy them from each subreddit page into the tracker, and it ranks the communities by the share of subscribers who are active.",
  },
  {
    q: "Why use the online-to-subscriber ratio instead of raw size?",
    a: "Raw size mostly measures how long a community has existed. The ratio measures whether anyone is still there. A large community with a tiny ratio is usually read-only in practice; a smaller one with a high ratio is where a new post still gets replies.",
  },
  {
    q: "How many subreddits can I compare at once?",
    a: "Six at a time. That is enough for one shortlist, and the ranking is calculated in your browser, so nothing is sent anywhere.",
  },
  {
    q: "Is this the same as Reddit's own traffic stats?",
    a: "No. Moderators see pageviews and uniques in their own community's traffic page. This tool only uses the public subscriber and online counts that anyone can see without logging in.",
  },
];

export default function SubredditTrafficTrackerPage() {
  return (
    <MarketingPageShell>
      <MarketingHero
        eyebrow="Free Reddit tool"
        title="Subreddit Traffic Tracker"
        description="Compare up to six subreddits at once. Open each one, copy the members and online-now numbers Reddit shows, and the tracker ranks them by the ratio - the number that tells you where a post still gets replies."
      >
        <SubredditTrafficTracker />
      </MarketingHero>

      <section className="mt-12 grid gap-6 md:grid-cols-3">
        <MarketingCard>
          <h2 className="text-lg font-semibold">Subscribers = history</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            A community accumulates subscribers for years and never loses them when
            people stop visiting. On its own it says very little about today.
          </p>
        </MarketingCard>
        <MarketingCard>
          <h2 className="text-lg font-semibold">Online = right now</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            The online count moves through the day with the community&apos;s time
            zone. Compare communities in one sitting, not across days.
          </p>
        </MarketingCard>
        <MarketingCard>
          <h2 className="text-lg font-semibold">The ratio = where to post</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            The highest ratio in a set is usually the community that still answers.
            It is a rough signal, but it beats picking by subscriber count alone.
          </p>
        </MarketingCard>
      </section>

      <section className="mt-12">
        <MarketingSectionIntro
          eyebrow="FAQ"
          title="Subreddit traffic tracker: common questions"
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
          Want the details of a single community first?{" "}
          <Link className="underline" href="/tools/subreddit-viewer">
            Subreddit Viewer
          </Link>{" "}
          shows size, age and NSFW status for one subreddit. To pull the actual
          posts and comments for research,{" "}
          <Link className="underline" href="/tools/reddit-toolbox">
            Reddit Toolbox
          </Link>{" "}
          exports them to CSV or Markdown.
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
