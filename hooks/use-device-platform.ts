import { useEffect, useState } from "react";

import { detectDevicePlatform, type DevicePlatform } from "@/lib/device-platform";

export type { DevicePlatform };

/**
 * The visitor's platform, or null until the browser can be inspected.
 *
 * Null on the server and on the first client render, so callers can render
 * nothing (rather than the wrong thing) during hydration. This matches the
 * contract PlatformNotice already relies on: identical static HTML, no
 * hydration mismatch.
 */
export function useDevicePlatform(): DevicePlatform | null {
  const [platform, setPlatform] = useState<DevicePlatform | null>(null);

  useEffect(() => {
    setPlatform(
      detectDevicePlatform(navigator.userAgent, navigator.maxTouchPoints),
    );
  }, []);

  return platform;
}
