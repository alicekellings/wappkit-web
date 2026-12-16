"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { ADS_ENABLED, IN_PAGE_PUSH } from "@/config/ads";

/**
 * Monetag In-Page Push: a floating card rendered in the main document
 * (cannot live in the sandboxed iframe used by AdSlot).
 * Loaded once per browser session, only on allowed path prefixes
 * (blog articles), never on checkout / pricing / download pages.
 */
export function InPagePush() {
  const pathname = usePathname() || "";

  useEffect(() => {
    if (!ADS_ENABLED || !IN_PAGE_PUSH.enabled || !IN_PAGE_PUSH.zone) return;
    if (!IN_PAGE_PUSH.paths.some((p) => pathname.startsWith(p))) return;
    if (document.querySelector("script[data-wk-ipp]")) return;

    const s = document.createElement("script");
    s.dataset.zone = IN_PAGE_PUSH.zone;
    s.dataset.wkIpp = "1";
    s.src = IN_PAGE_PUSH.src;
    s.async = true;
    document.body.appendChild(s);
  }, [pathname]);

  return null;
}
