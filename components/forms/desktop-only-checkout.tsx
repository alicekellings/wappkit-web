"use client";

import { CheckoutButton } from "@/components/forms/checkout-button";
import type { ButtonProps } from "@/components/ui/button";
import { useDevicePlatform } from "@/hooks/use-device-platform";
import { DESKTOP_PLATFORMS } from "@/lib/device-platform";

type DesktopOnlyCheckoutProps = {
  toolSlug: string;
  label: string;
  /**
   * "windows" for a Windows installer, "desktop" for anything that runs in a
   * laptop/desktop browser (e.g. an extension bought for Chrome on a Mac).
   */
  requires?: "windows" | "desktop";
  className?: string;
  rounded?: ButtonProps["rounded"];
  size?: ButtonProps["size"];
  variant?: ButtonProps["variant"];
};

/**
 * Checkout for a desktop product, not rendered on phones or tablets.
 *
 * The funnel showed a phone visitor tapping "Unlock Full Version" for a Windows
 * .exe, landing on the Creem cashier and dying there — a purchase that could
 * never complete. A phone can also never install a desktop browser extension.
 * So the buy button only appears on a platform the product can actually run on;
 * everyone else keeps the download link and the platform notice that points at
 * the Android build or the browser extension.
 *
 * Renders nothing until the platform is known, which keeps the static HTML
 * identical for crawlers and avoids a hydration mismatch — the same pattern as
 * PlatformNotice.
 */
export function DesktopOnlyCheckout({
  toolSlug,
  label,
  requires = "windows",
  className,
  rounded,
  size,
  variant,
}: DesktopOnlyCheckoutProps) {
  const platform = useDevicePlatform();

  if (!platform) return null;

  const allowed =
    requires === "desktop"
      ? DESKTOP_PLATFORMS.includes(platform)
      : platform === "windows";

  if (!allowed) return null;

  return (
    <CheckoutButton
      toolSlug={toolSlug}
      label={label}
      className={className}
      rounded={rounded}
      size={size}
      variant={variant}
    />
  );
}
