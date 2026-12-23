"use client";

import { useEffect, useRef } from "react";

import { ADS_ENABLED, AD_SLOTS, type AdSlotId } from "@/config/ads";
import { cn } from "@/lib/utils";

/**
 * Renders one ad slot from config/ads.ts directly in the main document.
 *
 * 2026-12-23: Adsterra support confirmed ad code must be inserted directly
 * into the site's source code; code running inside an iframe is rejected
 * (empty 403 script, 0 impressions). This component therefore injects the
 * slot's snippet into the page DOM (scripts created via createElement so
 * the browser executes them) instead of a sandboxed srcDoc iframe.
 *
 * The snippet is our own config (config/ads.ts), not user input. The
 * "Sponsored" label stays so the ad never looks like body text.
 *
 * Guard rails on re-renders/route changes:
 *  - Everything we add is tracked and removed on unmount.
 *  - The network's global queue (atAsyncOptions) is reset before injecting
 *    so navigating between articles loads a fresh copy into the new slot.
 */
export function AdSlot({ id, className }: { id: AdSlotId; className?: string }) {
  const slot = AD_SLOTS[id];
  const hostRef = useRef<HTMLDivElement | null>(null);
  const enabled = ADS_ENABLED && !!slot?.enabled && !!slot.html.trim();

  useEffect(() => {
    if (!enabled) return;
    const host = hostRef.current;
    if (!host) return;

    const added: Element[] = [];
    const parsed = new DOMParser().parseFromString(`<!doctype html><body>${slot.html}</body>`, "text/html");
    const body = parsed.body;

    // 1. reset the network's global queue, then take everything it needs
    if (body.textContent && body.textContent.includes("atAsyncOptions")) {
      (window as unknown as { atAsyncOptions?: unknown[] }).atAsyncOptions = [];
    }
    // 2. move non-script markup (containers etc.) into the slot
    const containerId = `wk-ad-${id}`;
    const wrapper = document.createElement("div");
    wrapper.id = containerId;
    wrapper.style.display = "flex";
    wrapper.style.justifyContent = "center";
    wrapper.style.width = "100%";
    for (const node of Array.from(body.childNodes)) {
      if (node.nodeName === "SCRIPT") continue;
      wrapper.appendChild(document.importNode(node, true));
    }
    host.appendChild(wrapper);
    added.push(wrapper);
    // 3. create scripts via createElement so they actually execute
    for (const s of Array.from(body.querySelectorAll("script"))) {
      const el = document.createElement("script");
      for (const attr of Array.from(s.attributes)) el.setAttribute(attr.name, attr.value);
      if (s.src) {
        el.async = true;
        el.src = s.src;
      } else {
        el.textContent = s.textContent || "";
      }
      document.body.appendChild(el);
      added.push(el);
    }

    return () => {
      for (const el of added) el.remove();
    };
  }, [enabled, slot?.html, id]);

  if (!enabled) return null;
  return (
    <aside
      aria-label="Sponsored"
      data-ad-slot={id}
      className={cn("my-7 flex-col items-center", slot.mobile ? "flex" : "hidden md:flex", className)}
    >
      <div ref={hostRef} className="flex w-full justify-center" style={{ minHeight: slot.height }} />
      <span className="mt-1 text-[10px] leading-none text-muted-foreground/70">Sponsored</span>
    </aside>
  );
}
