import { ADS_ENABLED, AD_SLOTS, type AdSlotId } from "@/config/ads";
import { cn } from "@/lib/utils";

/**
 * Renders one ad slot from config/ads.ts inside a sandboxed iframe.
 * Reserves its height up front so the page does not jump (CLS).
 */
export function AdSlot({ id, className }: { id: AdSlotId; className?: string }) {
  const slot = AD_SLOTS[id];
  if (!ADS_ENABLED || !slot?.enabled || !slot.html.trim()) {
    return null;
  }

  const srcDoc = `<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;display:flex;justify-content:center}</style></head><body>${slot.html}</body></html>`;

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={id}
      className={cn(
        "my-8 flex-col items-center",
        slot.mobile ? "flex" : "hidden md:flex",
        className,
      )}
    >
      <span className="mb-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        Advertisement
      </span>
      <iframe
        title={`ad-${id}`}
        srcDoc={srcDoc}
        width={slot.width}
        height={slot.height}
        loading="lazy"
        scrolling="no"
        // No allow-same-origin: a srcDoc iframe would otherwise inherit
        // wappkit.com's origin and the ad script could touch the parent page.
        // No allow-top-navigation: ads can never redirect the reader.
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
        style={{ border: 0, maxWidth: "100%", minHeight: slot.height }}
      />
    </aside>
  );
}
