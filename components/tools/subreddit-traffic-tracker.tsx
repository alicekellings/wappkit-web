"use client";

import { useState } from "react";

import {
  engagementRatio,
  fetchSubreddit,
  cleanSubredditName,
  type SubredditInfo,
} from "@/components/tools/subreddit-lookup";

type Row = SubredditInfo | { name: string; failed: true };

const SAMPLE = "SaaS, Entrepreneur, webdev, smallbusiness";

/**
 * Subreddit traffic tracker: compare several communities side by side on the
 * numbers Reddit publishes - subscribers, who is online right now, and the
 * ratio between the two.
 *
 * The ratio is the useful part. A 2M-subscriber sub with 300 people online is
 * an archive; a 40K sub with 900 online is where conversations actually happen.
 */
export function SubredditTrafficTracker() {
  const [input, setInput] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [busy, setBusy] = useState(false);
  const [loadedAt, setLoadedAt] = useState<number>(0);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    const names = input
      .split(/[\s,;]+/)
      .map(cleanSubredditName)
      .filter((n) => /^[A-Za-z0-9_]{2,21}$/.test(n))
      .slice(0, 6);
    if (names.length === 0) return;

    setBusy(true);
    setRows([]);
    // Sequential with a small gap: six parallel requests to Reddit from one
    // browser is what gets a visitor rate-limited, not the volume itself.
    const out: Row[] = [];
    for (const name of names) {
      const state = await fetchSubreddit(name);
      out.push(state.kind === "ok" ? state.info : { name, failed: true });
      setRows([...out]);
      await new Promise((r) => setTimeout(r, 350));
    }
    setLoadedAt(Date.now());
    setBusy(false);
  }

  const ok = rows.filter((r): r is SubredditInfo => !("failed" in r));
  const ranked = [...ok].sort(
    (a, b) => engagementRatio(b) - engagementRatio(a),
  );

  return (
    <div className="space-y-5">
      <form onSubmit={run} className="space-y-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Up to 6 subreddits, comma separated - e.g. ${SAMPLE}`}
          aria-label="Subreddit names"
          className="h-12 w-full rounded-xl border border-border bg-background px-4 text-base"
        />
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={busy}
            data-umami-event="subreddit_traffic_tracker"
            className="h-12 rounded-xl bg-orange-600 px-6 font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
          >
            {busy ? "Checking..." : "Compare traffic"}
          </button>
          <button
            type="button"
            onClick={() => setInput(SAMPLE)}
            className="text-sm underline underline-offset-4"
          >
            Use an example
          </button>
        </div>
      </form>

      {rows.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                <th className="p-3 font-semibold">Subreddit</th>
                <th className="p-3 font-semibold">Subscribers</th>
                <th className="p-3 font-semibold">Online now</th>
                <th className="p-3 font-semibold">Online / subs</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((r) => (
                <tr key={r.name} className="border-t border-border/70">
                  <td className="p-3">
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener nofollow"
                      className="underline underline-offset-4"
                    >
                      r/{r.name}
                    </a>
                  </td>
                  <td className="p-3">{r.subscribers.toLocaleString()}</td>
                  <td className="p-3">{r.activeUsers.toLocaleString()}</td>
                  <td className="p-3">
                    {(engagementRatio(r) * 100).toFixed(2)}%
                  </td>
                </tr>
              ))}
              {rows
                .filter((r): r is { name: string; failed: true } => "failed" in r)
                .map((r) => (
                  <tr key={`f-${r.name}`} className="border-t border-border/70">
                    <td className="p-3 text-muted-foreground">r/{r.name}</td>
                    <td className="p-3 text-muted-foreground" colSpan={3}>
                      Not available - private, banned, or the name is wrong.
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {ranked.length > 1 && (
        <p className="text-sm leading-6 text-muted-foreground">
          Sorted by the share of subscribers who are online right now. The highest
          ratio is usually the community where a new post still gets replies;
          the lowest is usually an archive people read but no longer post in.
        </p>
      )}

      {loadedAt > 0 && (
        <p className="text-xs text-muted-foreground">
          Numbers come from Reddit&apos;s public subreddit data at{" "}
          {new Date(loadedAt).toLocaleTimeString()}. &quot;Online now&quot; moves
          all day, so compare communities in the same session.
        </p>
      )}
    </div>
  );
}
