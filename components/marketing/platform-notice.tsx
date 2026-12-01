"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Platform = "windows" | "mac" | "linux" | "phone" | "tablet" | "other";

function detect(): Platform {
  const ua = navigator.userAgent;
  const touch = navigator.maxTouchPoints > 1;

  // iPadOS 13+ reports a desktop Mac UA, so touch has to break the tie.
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && touch)) return "tablet";
  if (/iPhone|iPod/.test(ua)) return "phone";
  if (/Android/.test(ua)) return touch ? "tablet" : "phone";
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
    body: "The Reddit Toolbox download on this page is a Windows installer. On Linux, the Reddit Reader extension is the supported path, and it installs from the Chrome Web Store in Firefox or Chromium.",
    href: "/tools/reddit-viewer-extension",
    label: "Get the browser extension",
    target: "extension",
  },
  phone: {
    body: "Reddit Toolbox is a Windows desktop program, so it will not install on a phone. On Android, the free Reddit Reader APK reads public threads and RSS feeds without an account. It is 105 KB.",
    href: "/tools/reddit-reader-android",
    label: "Get the Android build",
    target: "android",
  },
  tablet: {
    body: "Reddit Toolbox is a Windows desktop program, so it will not install on a tablet. On Android tablets the free Reddit Reader APK works the same way, at 105 KB and without an account.",
    href: "/tools/reddit-reader-android",
    label: "Get the Android build",
    target: "android",
  },
  other: {
    body: "The download on this page is a Windows installer. If you are not on Windows, the Reddit Reader extension covers public threads in Chrome, Edge and Firefox instead.",
    href: "/tools/reddit-viewer-extension",
    label: "Get the browser extension",
    target: "extension",
  },
};

/**
 * Tells visitors on a non-Windows device that the .exe will not run for them,
 * and hands them the product that does work there.
 *
 * Why this exists: the funnel showed 14 sessions landing on the Reddit Toolbox
 * page and none downloading. Their devices were 6 phones or tablets and 4 Macs,
 * against a Windows-only installer. The page was not missing a call to action,
 * it was offering the wrong file.
 *
 * Renders nothing on the server, so the static HTML stays identical for
 * crawlers and there is no hydration mismatch.
 */
export function PlatformNotice() {
  const [platform, setPlatform] = useState<Platform | null>(null);

  useEffect(() => {
    setPlatform(detect());
  }, []);

  if (!platform || platform === "windows") return null;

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
