"use client";

import {
  engagementRatio,
  subredditAgeYears,
  useSubredditLookup,
} from "@/components/tools/subreddit-lookup";

function fmt(n: number) {
  return n.toLocaleString();
}

/**
 * Subreddit viewer: look up any public subreddit and see what a logged-out
 * visitor sees - size, who is online, age, and a link to open it without an
 * account.
 */
export function SubredditViewer() {
  const { value, setValue, state, submit } = useSubredditLookup();

  return (
    <div className="space-y-5">
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <input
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
          {state.kind === "loading" ? "Loading..." : "View subreddit"}
        </button>
      </form>

      {state.kind === "ok" && (
        <div className="rounded-xl border border-border bg-background p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-semibold">r/{state.info.name}</h3>
            <a
              href={state.info.url}
              target="_blank"
              rel="noopener nofollow"
              className="text-sm underline underline-offset-4"
            >
              Open on Reddit
            </a>
          </div>
          {state.info.title ? (
            <p className="mt-1 text-sm text-muted-foreground">{state.info.title}</p>
          ) : null}

          <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["Subscribers", fmt(state.info.subscribers)],
              ["Online now", fmt(state.info.activeUsers)],
              ["Age", `${subredditAgeYears(state.info.createdUtc).toFixed(1)} yrs`],
              ["NSFW", state.info.over18 ? "Yes" : "No"],
            ].map(([label, val]) => (
              <div
                key={label}
                className="rounded-lg border border-border/70 bg-muted/40 p-3"
              >
                <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                  {label}
                </dt>
                <dd className="mt-1 text-lg font-semibold">{val}</dd>
              </div>
            ))}
          </dl>

          {state.info.description ? (
            <p className="mt-4 line-clamp-4 text-sm leading-6 text-muted-foreground">
              {state.info.description}
            </p>
          ) : null}
        </div>
      )}

      {state.kind === "missing" && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm">
          <p className="font-semibold text-red-800">
            No public subreddit named {state.name ? `r/${state.name}` : "that"}.
          </p>
          <p className="mt-1 text-red-900/80">
            Check the spelling, or the community may have been banned or renamed.
          </p>
        </div>
      )}

      {state.kind === "private" && (
        <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm">
          <p className="font-semibold text-orange-800">
            r/{state.name} is private or restricted.
          </p>
          <p className="mt-1 text-orange-900/80">
            Reddit will not return its details to a logged-out visitor. That is the
            community&apos;s choice, not an error here.
          </p>
        </div>
      )}

      {state.kind === "error" && (
        <div className="rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm">
          <p className="font-semibold text-orange-800">
            Reddit did not answer this browser request.
          </p>
          <p className="mt-1 text-orange-900/80">
            Open{" "}
            <a
              className="underline"
              target="_blank"
              rel="noopener nofollow"
              href={`https://www.reddit.com/r/${state.name || "webdev"}/`}
            >
              reddit.com/r/{state.name || "webdev"}
            </a>{" "}
            in a private window instead - the numbers are on the sidebar.
          </p>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        The lookup runs in your browser against Reddit&apos;s public subreddit data.
        Wappkit does not store the names you look up.
      </p>
    </div>
  );
}
