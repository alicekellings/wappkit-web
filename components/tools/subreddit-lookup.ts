/**
 * Shared subreddit helpers. No network calls: Reddit blocks cross-site
 * requests to its public JSON (403 / CORS, verified 2026-12-16), so the tools
 * build direct links and let the visitor read the numbers on Reddit itself.
 */
export function cleanSubredditName(raw: string) {
  return raw
    .trim()
    .replace(/^https?:\/\/(www\.|old\.)?reddit\.com/i, "")
    .replace(/^\/?r\//i, "")
    .replace(/^\/+|\/+$/g, "")
    .replace(/^@/, "")
    .split("/")[0];
}

export function isValidSubredditName(name: string) {
  return /^[A-Za-z0-9_]{2,21}$/.test(name);
}

export function subredditLinks(name: string) {
  const base = `https://www.reddit.com/r/${name}`;
  return {
    home: `${base}/`,
    newest: `${base}/new/`,
    topWeek: `${base}/top/?t=week`,
    about: `${base}/about/`,
    rules: `${base}/about/rules/`,
    search: `${base}/search/?restrict_sr=1&q=`,
    oldReddit: `https://old.reddit.com/r/${name}/`,
  };
}
