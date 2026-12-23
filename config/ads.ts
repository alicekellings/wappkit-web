/**
 * Ad slot registry - the ONLY file to touch when switching ad networks.
 *
 * How to use:
 *  1. Register on Adsterra / Monetag, create a Banner (or Native) unit.
 *  2. Paste the HTML snippet they give you into `html` of a slot below.
 *  3. Set `enabled: true`, rebuild, deploy.
 *
 * Rules (protect rankings and the ad account):
 *  - Banner / Native only. NO popunder, NO redirect, NO Social Bar.
 *  - Empty `html` or `enabled: false` renders nothing (safe default).
 *  - One unit per page. The same Adsterra key twice on one page risks no-fill.
 *
 * Each snippet is rendered inside a sandboxed iframe, so a network's
 * document.write / global variables can never break the page, and swapping
 * networks is a one-line change here.
 */
export type AdSlotId = "article-top" | "article-bottom" | "sidebar";

export interface AdSlotConfig {
  enabled: boolean;
  /** Network name, for your own bookkeeping only. */
  provider: "adsterra" | "monetag" | "aads" | "none";
  /** Raw HTML snippet from the network dashboard. */
  html: string;
  width: number;
  height: number;
  /** Show on mobile (<768px). Use 320x50 / 300x250 units for mobile. */
  mobile: boolean;
}

/** Master switch. Set false to turn every ad off instantly. */
export const ADS_ENABLED = true;

/**
 * Monetag floating formats. One slot, swappable between:
 *   In-Page Push (Banner): zone 12502707, https://nap5k.com/tag.min.js
 *   Vignette banner:       zone 12509813, https://n6wxm.com/vignette.min.js
 *
 * History:
 *  2026-12-17 In-Page Push served deceptive creatives twice (fake "security
 *  check" on a TW/HK IP, fake "Download is ready" prompt on a US IP), and two
 *  cards stacked on one page. Retired - do not switch back to it.
 *
 * Vignette is an interstitial on navigation. That is the format Google treats
 * most harshly on mobile, so it is limited to blog articles and to one load per
 * session (see components/ads/floating-ad.tsx).
 *
 * NOTE: public/sw.js is the Monetag site-verification file - never delete it.
 */
export const FLOATING_AD = {
  // OFF 2026-12-17. Monetag's demand pool served deceptive creatives on every
  // format tried, from both TW/HK and US IPs:
  //   In-Page Push: fake "security check" card, then fake "Download is ready"
  //                 prompt, twice stacked on one page.
  //   Vignette:     the same fake "Download is ready / Tap to proceed" modal,
  //                 centred with a large blue Continue button.
  // These are prohibited deceptive-ad patterns and a malware risk. The site is
  // not re-enabling any Monetag format; public/sw.js stays only because
  // Monetag requires it for site verification.
  enabled: false,
  provider: "monetag" as const,
  format: "vignette" as const,
  zone: "12509813",
  src: "https://n6wxm.com/vignette.min.js",
  paths: ["/blog/"],
  /** sessionStorage key - one impression per browser session. */
  storageKey: "wk-ad-vignette",
};

export const AD_SLOTS: Record<AdSlotId, AdSlotConfig> = {
  // Adsterra Banner 728x90, ad unit 33031841 (site 6284094), 2026-12-23 A/B test.
  // Temporarily replaces the 300x250 unit at the top of the article body to
  // find out whether the other Adsterra units serve. Revert after the test.
  "article-top": {
    enabled: true,
    provider: "adsterra",
    html: `<script>
  atOptions = {
    'key' : 'cf55059553a9d53dbd33c983e6b3e9b7',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/cf55059553a9d53dbd33c983e6b3e9b7"></script>`,
    width: 728,
    height: 90,
    mobile: false,
  },
  "article-bottom": {
    enabled: false,
    provider: "adsterra",
    html: "",
    width: 300,
    height: 250,
    mobile: true,
  },
  sidebar: {
    enabled: false,
    provider: "adsterra",
    html: "",
    width: 160,
    height: 600,
    mobile: false,
  },
};
