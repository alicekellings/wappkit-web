"use client";

import { useState } from "react";

import {
  cleanSubredditName,
  isValidSubredditName,
  subredditLinks,
} from "@/components/tools/subreddit-lookup";

const checklist = [
  ["Members and online count", "Shown at the top of the subreddit (sidebar on desktop, About tab on mobile)."],
  ["Newest posts", "Open New. If the latest post is days old, the community is quiet."],
  ["Replies on recent posts", "Posts from the last 24h with 0 comments mean few readers are active."],
  ["Rules", "Check karma / account-age limits and whether links or self-promotion are allowed."],
  ["Top of the week", "Shows what this community actually rewards."],
] as const;

/**
 * Subreddit viewer: turns a subreddit name into direct, no-login links plus a
 * short checklist of what to look at. Works without any API.
 */
export function SubredditViewer() {
  const [value, setValue] = useState("");
  const [name, setName] = useState("");
  const [invalid, setInvalid] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n = cleanSubredditName(value);
    if (!isValidSubredditName(n)) {
      setInvalid(true);
      setName("");
      return;
    }
    setInvalid(false);
    setName(n);
  }

  const links = name ? subredditLinks(name) : null;

  return (
    <div className="space-y-5">
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <input
          id="subreddit-viewer-input"
          name="subreddit"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Subreddit name, e.g. webdev or r/SaaS"
          aria-label="Subreddit name"
          className="h-12 flex-1 rounded-xl border border-border bg-background px-4 text-base"
        />
        <button
          type="submit"
          data-umami-event="subreddit_viewer_lookup"
          className="h-12 rounded-xl bg-orange-600 px-6 font-semibold text-white hover:bg-orange-700"
        >
          View subreddit
        </button>
      </form>

      {invalid && (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          Subreddit names are 2-21 letters, numbers or underscores.
        </p>
      )}

      {links && (
        <div className="rounded-xl border border-border bg-background p-5">
          <h3 className="text-xl font-semibold">r/{name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            All links open the public pages - no account needed.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              ["Open subreddit", links.home],
              ["Newest posts", links.newest],
              ["Top this week", links.topWeek],
              ["Rules", links.rules],
              ["Old Reddit view", links.oldReddit],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener nofollow"
                data-umami-event="subreddit_viewer_open"
                className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted"
              >
                {label}
              </a>
            ))}
          </div>
          <ol className="mt-5 space-y-3">
            {checklist.map(([title, text], i) => (
              <li key={title} className="text-sm leading-6">
                <span className="font-semibold">{i + 1}. {title}.</span>{" "}
                <span className="text-muted-foreground">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Runs entirely in your browser. Wappkit does not send or store the names you enter.
      </p>
    </div>
  );
}
