"use client";

import { useState } from "react";

type Result =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "ok"; name: string; karma: number; created: number }
  | { kind: "missing"; name: string }
  | { kind: "error"; name: string };

const clean = (v: string) => v.trim().replace(/^\/?u\//i, "").replace(/^@/, "");

export function ShadowbanChecker() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Result>({ kind: "idle" });

  async function check(e: React.FormEvent) {
    e.preventDefault();
    const name = clean(value);
    if (!/^[A-Za-z0-9_-]{3,20}$/.test(name)) {
      setResult({ kind: "error", name: name || value });
      return;
    }
    setResult({ kind: "loading" });
    try {
      const res = await fetch(
        `https://www.reddit.com/user/${name}/about.json`,
        { credentials: "omit", cache: "no-store" },
      );
      if (res.status === 404) return setResult({ kind: "missing", name });
      if (!res.ok) return setResult({ kind: "error", name });
      const json = await res.json();
      const d = json?.data ?? {};
      if (d.is_suspended) return setResult({ kind: "missing", name });
      setResult({
        kind: "ok",
        name,
        karma: Number(d.total_karma ?? 0),
        created: Number(d.created_utc ?? 0),
      });
    } catch {
      setResult({ kind: "error", name });
    }
  }

  const name = "name" in result ? result.name : clean(value);

  return (
    <div className="space-y-5">
      <form onSubmit={check} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Reddit username, e.g. spez"
          aria-label="Reddit username"
          className="h-12 flex-1 rounded-xl border border-border bg-background px-4 text-base"
        />
        <button
          type="submit"
          data-umami-event="shadowban_check"
          className="h-12 rounded-xl bg-orange-600 px-6 font-semibold text-white hover:bg-orange-700"
        >
          {result.kind === "loading" ? "Checking…" : "Check shadowban"}
        </button>
      </form>

      {result.kind === "ok" && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4">
          <p className="font-semibold text-green-800">
            u/{result.name} is visible to logged-out visitors. No site-wide shadowban.
          </p>
          <p className="mt-1 text-sm text-green-900/80">
            {result.karma.toLocaleString()} karma
            {result.created
              ? ` · account created ${new Date(result.created * 1000).toLocaleDateString()}`
              : ""}
            . If single posts still vanish, a subreddit filter or AutoModerator is the
            usual cause, not a shadowban.
          </p>
        </div>
      )}

      {result.kind === "missing" && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <p className="font-semibold text-red-800">
            Reddit returns “not found” for u/{result.name}.
          </p>
          <p className="mt-1 text-sm text-red-900/80">
            If the account exists and you can log in, this is the classic sign of a
            site-wide shadowban (or a suspension). Appeal at reddit.com/appeal.
          </p>
        </div>
      )}

      {result.kind === "error" && (
        <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm">
          <p className="font-semibold text-orange-800">
            Reddit did not answer this browser request. Check it manually in 30 seconds:
          </p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-orange-900/90">
            <li>Open a private / incognito window (logged out).</li>
            <li>
              Visit{" "}
              <a
                className="underline"
                target="_blank"
                rel="noopener nofollow"
                href={`https://www.reddit.com/user/${name || "USERNAME"}`}
              >
                reddit.com/user/{name || "USERNAME"}
              </a>
              .
            </li>
            <li>
              “Page not found” on an account you can log in to means a shadowban.
            </li>
          </ol>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        The check runs in your browser against Reddit’s public profile data. Wappkit
        does not store the usernames you enter.
      </p>
    </div>
  );
}

