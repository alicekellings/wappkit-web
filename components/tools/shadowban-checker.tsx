"use client";

import { useState } from "react";

/**
 * Reddit shadowban checker as a no-API wizard. Reddit blocks cross-site
 * requests to its public JSON (403 / CORS, verified 2026-12-16), so the tool
 * builds the logged-out profile link and walks the visitor through the check.
 */
const clean = (v: string) =>
  v
    .trim()
    .replace(/^https?:\/\/(www\.|old\.)?reddit\.com/i, "")
    .replace(/^\/?(u|user)\//i, "")
    .replace(/^@/, "")
    .split("/")[0];

export function ShadowbanChecker() {
  const [value, setValue] = useState("");
  const [name, setName] = useState("");
  const [invalid, setInvalid] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n = clean(value);
    if (!/^[A-Za-z0-9_-]{3,20}$/.test(n)) {
      setInvalid(true);
      setName("");
      return;
    }
    setInvalid(false);
    setName(n);
  }

  const profile = `https://www.reddit.com/user/${name}/`;
  const oldProfile = `https://old.reddit.com/user/${name}/`;

  return (
    <div className="space-y-5">
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <input
          id="shadowban-username"
          name="username"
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
          Check shadowban
        </button>
      </form>

      {invalid && (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          Reddit usernames are 3-20 letters, numbers, underscores or dashes.
        </p>
      )}

      {name && (
        <div className="rounded-xl border border-border bg-background p-5 text-sm leading-6">
          <h3 className="text-lg font-semibold">Check u/{name} in 30 seconds</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            <li>Open a private / incognito window so you are logged out.</li>
            <li>
              Open{" "}
              <a className="underline" target="_blank" rel="noopener nofollow" href={profile} data-umami-event="shadowban_open_profile">
                reddit.com/user/{name}
              </a>{" "}
              (or the{" "}
              <a className="underline" target="_blank" rel="noopener nofollow" href={oldProfile}>
                old Reddit view
              </a>
              ).
            </li>
            <li>Read the result below.</li>
          </ol>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-green-200 bg-green-50 p-3">
              <p className="font-semibold text-green-800">Profile and posts show</p>
              <p className="text-green-900/80">No site-wide shadowban. Vanishing posts are a subreddit filter or AutoModerator.</p>
            </div>
            <div className="rounded-lg border border-red-200 bg-red-50 p-3">
              <p className="font-semibold text-red-800">&ldquo;Page not found&rdquo;</p>
              <p className="text-red-900/80">On an account you can log in to, this is a shadowban or suspension. Appeal at reddit.com/appeal.</p>
            </div>
          </div>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Runs entirely in your browser. Wappkit does not send or store the usernames you enter.
      </p>
    </div>
  );
}
