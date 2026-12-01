"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Platform = "windows" | "mac" | "linux" | "android" | "ios" | "other";

function detect(): Platform {
  const ua = navigator.userAgent;
  const touch = navigator.maxTouchPoints > 1;

  // iPadOS 13+ sends a desktop Mac UA, so touch has to break the tie.
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && touch)) return "ios";
  if (/iPhone|iPod/.test(ua)) return "ios";
  if (/Android/.test(ua)) return "android";
  if (/Windows/.test(ua)) return "windows";
  if (/Macintosh|Mac OS X/.test(ua)) return "mac";
  if (/Linux|X11|CrOS/.test(ua)) return "linux";
  return "other";
}

const NOTICE: Record<
  Exclude<Platform, "windows">,
  { body: string; href: string; label: string; target: string }
> = {
  mac: {
    body: "The Reddit Toolbox download on this page is a Windows installer. It will not run on macOS. The Reddit Reader extension does the same public-thread reading in Chrome, Edge and Firefox on a Mac.",
    href: "/tools/reddit-viewer-extension",
    label: "Get the browser extension",
    target: "extension",
  },
  linux: {
    body: "The Reddit Toolbox download on this page is a Windows installer. On Linux, the Reddit Reader extension is the supported path, and it installs in Firefox or Chromium.",
    href: "/tools/reddit-viewer-extension",
    label: "Get the browser extension",
    target: "extension",
  },
  android: {
    body: "Reddit Toolbox is a Windows desktop program, so it will not install on a phone or tablet. The free Reddit Reader APK reads public threads and RSS feeds without an account. It is 105 KB.",
    href: "/tools/reddit-reader-android",
    label: "Get the Android build",
    target: "android",
  },
  ios: {
    body: "Reddit Toolbox is a Windows desktop program, and there is no iOS build. Safari can still read public threads and RSS feeds without an account, and the guide walks through the five methods that work.",
    href: "/blog/browse-reddit-without-account-2025",
    label: "Read the no-account guide",
    target: "guide",
  },
  other: {
    body: "The download on this page is a Windows installer. If you are not on Windows, the Reddit Reader extension covers public threads in Chrome, Edge and Firefox instead.",
    href: "/tools/reddit-viewer-extension",
    label: "Get the browser extension",
    target: "extension",
  },
};

const WINDOWS_NOTICE = {
  title: "This is a research tool, not a reader",
  body: "Reddit Toolbox pulls subreddit activity into a desktop workflow for tracking and export. If you came here to read public threads without an account, the Reddit Reader extension opens them in your browser and installs in one click.",
  href: "/tools/reddit-viewer-extension",
  label: "Open threads in your browser instead",
  target: "extension",
};

/**
 * Tells visitors on a non-Windows device that the .exe will not run for them,
 * and hands them the option that does work there.
 *
 * On Windows the same block explains what the product actually is. The funnel
 * showed seven Windows sessions landing here and none clicking download: they
 * arrive from an article about reading Reddit without an account, and the page
 * answers a different question, so they leave in under a minute. The extension
 * converts at 29% because it is the reader those visitors expected.
 *
 * Renders nothing on the server, so the static HTML stays identical for
 * crawlers and there is no hydration mismatch.
 */
export function PlatformNotice() {
  const [platform, setPlatform] = useState<Platform | null>(null);

  useEffect(() => {
    setPlatform(detect());
  }, []);

  if (!platform) return null;

  if (platform === "windows") {
    return (
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 text-sm leading-6 text-slate-900">
        <p className="font-semibold">{WINDOWS_NOTICE.title}</p>
        <p className="mt-1.5 text-slate-700">{WINDOWS_NOTICE.body}</p>
        <Link
          href={WINDOWS_NOTICE.href}
          className="mt-3 inline-flex items-center gap-1.5 font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4 hover:text-black"
          data-umami-event="intent_notice_clicked"
          data-umami-event-platform={platform}
          data-umami-event-target={WINDOWS_NOTICE.target}
        >
          {WINDOWS_NOTICE.label}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    );
  }

  const notice = NOTICE[platform];

  return (
    <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/80 p-5 text-sm leading-6 text-orange-950">
      <p className="font-semibold">This build is for Windows</p>
      <p className="mt-1.5 text-orange-900">{notice.body}</p>
      <Link
        href={notice.href}
        className="mt-3 inline-flex items-center gap-1.5 font-semibold text-orange-900 underline decoration-orange-300 underline-offset-4 hover:text-orange-950"
        data-umami-event="platform_notice_clicked"
        data-umami-event-platform={platform}
        data-umami-event-target={notice.target}
      >
        {notice.label}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}
