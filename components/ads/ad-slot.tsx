import { ADS_ENABLED, AD_SLOTS, type AdSlotId } from "@/config/ads";
import { cn } from "@/lib/utils";

/**
 * Renders one ad slot from config/ads.ts inside a sandboxed iframe.
 *
 * Styled to sit in the article flow: same column width, no card, no border,
 * paragraph-level margins, and a small muted "Sponsored" line. The label is
 * deliberately understated but never removed - an ad that cannot be told apart
 * from body text produces accidental clicks, which ad networks treat as
 * invalid traffic and can claw back.
 *
 * Height is reserved up front so the page does not jump (CLS).
 */
export function AdSlot({ id, className }: { id: AdSlotId; className?: string }) {
  const slot = AD_SLOTS[id];
  if (!ADS_ENABLED || !slot?.enabled || !slot.html.trim()) {
    return null;
  }

  const srcDoc = `<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent;display:flex;justify-content:center}</style></head><body>${slot.html}</body></html>`;

  return (
    <aside
      aria-label="Sponsored"
      data-ad-slot={id}
      className={cn(
        "my-7 flex-col items-center",
        slot.mobile ? "flex" : "hidden md:flex",
        className,
      )}
    >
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
      <span className="mt-1 text-[10px] leading-none text-muted-foreground/70">
        Sponsored
      </span>
    </aside>
  );
}
