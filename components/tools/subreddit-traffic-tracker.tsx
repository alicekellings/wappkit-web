"use client";

import { useState } from "react";

import {
  cleanSubredditName,
  isValidSubredditName,
  subredditLinks,
} from "@/components/tools/subreddit-lookup";

type Row = { name: string; members: string; online: string };

const SAMPLE = "SaaS, Entrepreneur, webdev, smallbusiness";

function num(v: string) {
  const s = v.trim().toLowerCase().replace(/,/g, "");
  const m = s.match(/^([\d.]+)\s*([km]?)$/);
  if (!m) return 0;
  const n = parseFloat(m[1]);
  return m[2] === "m" ? n * 1e6 : m[2] === "k" ? n * 1e3 : n;
}

/**
 * Subreddit traffic tracker: list up to six communities, open each one, type
 * in the members / online numbers Reddit shows, and get them ranked by the
 * online-to-members ratio. Nothing leaves the browser.
 */
export function SubredditTrafficTracker() {
  const [input, setInput] = useState("");
  const [rows, setRows] = useState<Row[]>([]);

  function build(e: React.FormEvent) {
    e.preventDefault();
    const names = Array.from(
      new Set(input.split(/[\s,;]+/).map(cleanSubredditName).filter(isValidSubredditName)),
    ).slice(0, 6);
    setRows(names.map((name) => ({ name, members: "", online: "" })));
  }

  function update(i: number, key: "members" | "online", v: string) {
    setRows((r) => r.map((row, j) => (j === i ? { ...row, [key]: v } : row)));
  }

  const ranked = rows
    .map((r) => ({ ...r, ratio: num(r.members) ? num(r.online) / num(r.members) : 0 }))
    .filter((r) => r.ratio > 0)
    .sort((a, b) => b.ratio - a.ratio);

  return (
    <div className="space-y-5">
      <form onSubmit={build} className="space-y-3">
        <input
          id="subreddit-tracker-input"
          name="subreddits"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Up to 6 subreddits, comma separated - e.g. ${SAMPLE}`}
          aria-label="Subreddit names"
          className="h-12 w-full rounded-xl border border-border bg-background px-4 text-base"
        />
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            data-umami-event="subreddit_traffic_tracker"
            className="h-12 rounded-xl bg-orange-600 px-6 font-semibold text-white hover:bg-orange-700"
          >
            Build comparison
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
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Open each subreddit, then copy the members and online numbers it shows
            (formats like 1.2m or 850k work).
          </p>
          {rows.map((r, i) => (
            <div
              key={r.name}
              className="grid grid-cols-1 items-center gap-2 rounded-xl border border-border p-3 sm:grid-cols-[1fr_9rem_9rem]"
            >
              <a
                href={subredditLinks(r.name).home}
                target="_blank"
                rel="noopener nofollow"
                className="font-medium underline underline-offset-4"
              >
                r/{r.name}
              </a>
              <input
                id={`members-${r.name}`}
                name={`members-${r.name}`}
                value={r.members}
                onChange={(e) => update(i, "members", e.target.value)}
                placeholder="Members"
                aria-label={`Members of r/${r.name}`}
                className="h-10 rounded-lg border border-border bg-background px-3 text-sm"
              />
              <input
                id={`online-${r.name}`}
                name={`online-${r.name}`}
                value={r.online}
                onChange={(e) => update(i, "online", e.target.value)}
                placeholder="Online now"
                aria-label={`Online now in r/${r.name}`}
                className="h-10 rounded-lg border border-border bg-background px-3 text-sm"
              />
            </div>
          ))}
        </div>
      )}

      {ranked.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left">
              <tr>
                <th className="p-3 font-semibold">Rank</th>
                <th className="p-3 font-semibold">Subreddit</th>
                <th className="p-3 font-semibold">Online / members</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((r, i) => (
                <tr key={r.name} className="border-t border-border/70">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3">r/{r.name}</td>
                  <td className="p-3">{(r.ratio * 100).toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Everything is calculated in your browser. Wappkit does not send or store anything you enter.
      </p>
    </div>
  );
}
