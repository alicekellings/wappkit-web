import { ADS_ENABLED, AD_SLOTS, type AdSlotId } from "@/config/ads";
import { cn } from "@/lib/utils";

/**
 * Renders one ad slot from config/ads.ts directly into the main document.
 *
 * 2026-12-23: Adsterra support (Intercom, agent Marcus) confirmed that ad code
 * must be inserted directly into the site's source code. Ad code running
 * inside an iframe returns an empty HTTP 403 script and never serves, which is
 * why every unit showed 0 impressions. This component therefore writes the
 * snippet into the page HTML as-is (server-rendered / static export), instead
 * of a sandboxed srcDoc iframe.
 *
 * The snippet is our own config (config/ads.ts), not user input. The muted
 * "Sponsored" label stays so the ad is never mistaken for body text.
 */
export function AdSlot({ id, className }: { id: AdSlotId; className?: string }) {
  const slot = AD_SLOTS[id];
  if (!ADS_ENABLED || !slot?.enabled || !slot.html.trim()) {
    return null;
  }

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
      <div
        className="flex w-full justify-center"
        style={{ minHeight: slot.height }}
        dangerouslySetInnerHTML={{ __html: slot.html }}
      />
      <span className="mt-1 text-[10px] leading-none text-muted-foreground/70">
        Sponsored
      </span>
    </aside>
  );
}
