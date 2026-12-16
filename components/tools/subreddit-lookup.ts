"use client";

import { useState } from "react";

/**
 * Shared Reddit subreddit lookup.
 *
 * Uses Reddit's public about.json, the same endpoint a logged-out browser
 * hits. No login, no API key, no Wappkit server in the middle - the request
 * goes from the visitor's browser straight to Reddit, so there is no shared
 * IP for Reddit to rate-limit on our behalf.
 */
export type SubredditInfo = {
  name: string;
  title: string;
  subscribers: number;
  activeUsers: number;
  createdUtc: number;
  description: string;
  over18: boolean;
  url: string;
};

export type LookupState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "ok"; info: SubredditInfo }
  | { kind: "missing"; name: string }
  | { kind: "private"; name: string }
  | { kind: "error"; name: string };

export function cleanSubredditName(raw: string) {
  return raw
    .trim()
    .replace(/^https?:\/\/(www\.)?reddit\.com/i, "")
    .replace(/^\/?r\//i, "")
    .replace(/^\/+|\/+$/g, "")
    .replace(/^@/, "");
}

export async function fetchSubreddit(name: string): Promise<LookupState> {
  try {
    const res = await fetch(
      `https://www.reddit.com/r/${encodeURIComponent(name)}/about.json`,
      { credentials: "omit", cache: "no-store" },
    );
    if (res.status === 404) return { kind: "missing", name };
    if (res.status === 403) return { kind: "private", name };
    if (!res.ok) return { kind: "error", name };
    const json = await res.json();
    const d = json?.data ?? {};
    if (!d.display_name) return { kind: "missing", name };
    return {
      kind: "ok",
      info: {
        name: d.display_name,
        title: d.title ?? "",
        subscribers: Number(d.subscribers ?? 0),
        activeUsers: Number(d.accounts_active ?? 0),
        createdUtc: Number(d.created_utc ?? 0),
        description: d.public_description ?? "",
        over18: Boolean(d.over18),
        url: `https://www.reddit.com/r/${d.display_name}/`,
      },
    };
  } catch {
    return { kind: "error", name };
  }
}

/** Rough age of a subreddit, in years, from its creation timestamp. */
export function subredditAgeYears(createdUtc: number) {
  if (!createdUtc) return 0;
  return (Date.now() / 1000 - createdUtc) / (365.25 * 24 * 3600);
}

/**
 * Engagement ratio: how many people are in the sub right now versus how many
 * are subscribed. A rough liveness signal - a large sub with almost nobody
 * active is usually an archive, not a community.
 */
export function engagementRatio(info: SubredditInfo) {
  if (!info.subscribers) return 0;
  return info.activeUsers / info.subscribers;
}

export function useSubredditLookup() {
  const [value, setValue] = useState("");
  const [state, setState] = useState<LookupState>({ kind: "idle" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const name = cleanSubredditName(value);
    if (!/^[A-Za-z0-9_]{2,21}$/.test(name)) {
      setState({ kind: "missing", name: name || value });
      return;
    }
    setState({ kind: "loading" });
    setState(await fetchSubreddit(name));
  }

  return { value, setValue, state, submit };
}
