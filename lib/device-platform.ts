export type DevicePlatform =
  | "windows"
  | "mac"
  | "linux"
  | "android"
  | "ios"
  | "other";

/**
 * Classify a visitor's platform from a user agent string.
 *
 * Pure so it can be unit-tested; pass the values explicitly instead of letting
 * it read `navigator` when testing.
 */
export function detectDevicePlatform(
  userAgent: string,
  maxTouchPoints: number,
): DevicePlatform {
  const touch = maxTouchPoints > 1;

  // iPadOS 13+ sends a desktop Mac UA, so touch has to break the tie.
  if (/iPad/.test(userAgent) || (/Macintosh/.test(userAgent) && touch)) {
    return "ios";
  }
  if (/iPhone|iPod/.test(userAgent)) return "ios";
  if (/Android/.test(userAgent)) return "android";
  if (/Windows/.test(userAgent)) return "windows";
  if (/Macintosh|Mac OS X/.test(userAgent)) return "mac";
  if (/Linux|X11|CrOS/.test(userAgent)) return "linux";
  return "other";
}

export const DESKTOP_PLATFORMS: ReadonlyArray<DevicePlatform> = [
  "windows",
  "mac",
  "linux",
];
