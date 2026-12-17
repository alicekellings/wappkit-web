"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { ADS_ENABLED, FLOATING_AD } from "@/config/ads";

/**
 * Loads Monetag's floating formats (In-Page Push / Vignette) in the main
 * document - they cannot live inside the sandboxed iframe that AdSlot uses.
 *
 * Guard rails, because these formats are intrusive by nature:
 *  - Only on `paths` (blog articles). Never on checkout, pricing or download.
 *  - At most one load per browser session (`sessionStorage`). A vignette fires
 *    on navigation, so without this every internal click would show an
 *    interstitial, which is exactly what Google penalises on mobile.
 *  - Off by default: `FLOATING_AD.enabled` must be turned on deliberately.
 */
export function FloatingAd() {
  const pathname = usePathname() || "";

  useEffect(() => {
    if (!ADS_ENABLED || !FLOATING_AD.enabled || !FLOATING_AD.zone) return;
    if (!FLOATING_AD.paths.some((p) => pathname.startsWith(p))) return;
    if (document.querySelector("script[data-wk-float]")) return;

    // One impression per session. Storage can throw in private mode on some
    // browsers, so treat a failure as "already shown" rather than retrying.
    try {
      if (sessionStorage.getItem(FLOATING_AD.storageKey) === "1") return;
      sessionStorage.setItem(FLOATING_AD.storageKey, "1");
    } catch {
      return;
    }

    const s = document.createElement("script");
    s.dataset.zone = FLOATING_AD.zone;
    s.dataset.wkFloat = "1";
    s.src = FLOATING_AD.src;
    s.async = true;
    document.body.appendChild(s);
  }, [pathname]);

  return null;
}
