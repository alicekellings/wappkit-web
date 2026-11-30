"use client";

import { useEffect } from "react";

import { trackEvent } from "@/lib/analytics";

/**
 * Records one `cta_clicked` event whenever a reader on a blog post opens a
 * page that sells something.
 *
 * Why this exists: the download and checkout buttons already report
 * `download_clicked` / `checkout_redirected`, but they live on the product
 * pages, so they cannot tell which article sent the visitor. Without this the
 * only answer to "which post converts" is a guess.
 *
 * Why a delegated listener instead of URL parameters: tagging every in-article
 * link with `?utm_source=<slug>` would fork the Cloudflare cache on every
 * product URL and hand Google a pile of parameterised internal links to crawl.
 * One listener on the document catches every CTA on the page instead, including
 * the promo cards that the article page renders outside the prose.
 *
 * Attribution afterwards is by session: Umami stores the event against the same
 * session as the `download_clicked` that may follow it, so the pair can be
 * joined in SQL.
 */

/** Paths that mean "the reader has left the article for something we sell". */
const PRODUCT_PATHS = [
  "/tools",
  "/reddit-viewer",
  "/reddit-save",
  "/reddit-alerts",
  "/reddit-viewer-extension",
  "/download",
  "/pricing",
  "/checkout",
  "/toolkit",
  "/gummysearch-alternative",
];

/** Paths that stay inside the blog and are therefore not a conversion. */
const BLOG_PATHS = ["/blog"];

function isUnder(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function classify(href: string): string | null {
  let url: URL;
  try {
    url = new URL(href, window.location.origin);
  } catch {
    return null;
  }

  // Off-site links (Reddit, extension stores, docs) are interest, not
  // conversion. The product pages are the only things this site sells.
  if (url.origin !== window.location.origin) return null;

  const path = url.pathname;
  if (BLOG_PATHS.some((prefix) => isUnder(path, prefix))) return null;
  if (!PRODUCT_PATHS.some((prefix) => isUnder(path, prefix))) return null;

  // Report the path only: query strings vary per click and would split the
  // metric into dozens of one-off rows.
  return path;
}

export function BlogCtaTracker({ slug }: { slug: string }) {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      // Capture phase, so a handler that calls stopPropagation() on the anchor
      // cannot make the click invisible here.
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      const destination = classify(href);
      if (!destination) return;

      trackEvent("cta_clicked", {
        from_slug: slug,
        to_path: destination,
      });
    }

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [slug]);

  return null;
}
