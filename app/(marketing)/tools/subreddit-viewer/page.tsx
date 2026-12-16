import Link from "next/link";

import {
  MarketingCard,
  MarketingHero,
  MarketingPageShell,
  MarketingSectionIntro,
} from "@/components/marketing/page-shell";
import { SubredditViewer } from "@/components/tools/subreddit-viewer";
import { constructMetadata } from "@/lib/utils";

const PAGE_PATH = "/tools/subreddit-viewer";

export const metadata = constructMetadata({
  title: "Subreddit Viewer - Check Any Subreddit Without Login | Wappkit",
  description:
    "Free subreddit viewer: enter a community name to see its subscribers, who is online now, its age and whether it is NSFW - without logging in to Reddit.",
  canonical: PAGE_PATH,
});

const faq = [
  {
    q: "What does this subreddit viewer show?",
    a: "The public details Reddit returns for any community: display name, title, subscriber count, how many people are online right now, when it was created, and whether it is marked NSFW. It does not read posts or comments.",
  },
  {
    q: "Do I need a Reddit account to use it?",
    a: "No. The lookup asks Reddit for the same public subreddit record a logged-out visitor gets. There is no login, no API key, and nothing to install.",
  },
  {
    q: "Why does a subreddit show as private or missing?",
    a: "Private, restricted and quarantined communities do not return their details to logged-out visitors. Banned or renamed subreddits return nothing at all. Both are Reddit's answer, not a fault in the tool.",
  },
  {
    q: "Is the subscriber count live?",
    a: "It is what Reddit reports at the moment you ask. Subscriber totals move slowly, but the online count changes all day, so two lookups a few hours apart can differ.",
  },
];

export default function SubredditViewerPage() {
  return (
    <MarketingPageShell>
      <MarketingHero
        eyebrow="Free Reddit tool"
        title="Subreddit Viewer"
        description="Look up any public subreddit without an account. See how big it is, how many people are online right now, how old it is, and whether it is marked NSFW."
      >
        <SubredditViewer />
      </MarketingHero>

      <section className="mt-12 grid gap-6 md:grid-cols-3">
        <MarketingCard>
          <h2 className="text-lg font-semibold">Size is not activity</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            A two-million-subscriber community with three hundred people online is
            mostly an archive. The online count tells you where replies still
            happen.
          </p>
        </MarketingCard>
        <MarketingCard>
          <h2 className="text-lg font-semibold">Age tells you the rules</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Communities older than a few years have usually settled their posting
            rules. Newer ones are still deciding what they tolerate.
          </p>
        </MarketingCard>
        <MarketingCard>
          <h2 className="text-lg font-semibold">Check before you post</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Confirming the exact spelling and whether a community is NSFW or
            restricted saves a removed post and a wasted write-up.
          </p>
        </MarketingCard>
      </section>

      <section className="mt-12">
        <MarketingSectionIntro
          eyebrow="FAQ"
          title="Subreddit viewer: common questions"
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
          Comparing several communities at once?{" "}
          <Link className="underline" href="/tools/subreddit-traffic-tracker">
            Subreddit Traffic Tracker
          </Link>{" "}
          puts up to six side by side and ranks them by how many subscribers are
          online. For post-level research,{" "}
          <Link className="underline" href="/tools/reddit-toolbox">
            Reddit Toolbox
          </Link>{" "}
          collects posts, comments and scores into a local table.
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
