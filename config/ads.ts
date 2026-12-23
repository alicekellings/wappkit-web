/**
 * Ad slot registry - the ONLY file to touch when switching ad networks.
 *
 * How to use it:
 *  1. Register on Adsterra / Monetag, create a Banner (or Native) unit.
 *  2. Paste the HTML snippet they give you into `html` of a slot below.
 *  3. Set `enabled: true`, rebuild, deploy.
 *
 * 2026-12-23: Adsterra's support confirmed (Intercom) that ad codes must be
 * inserted directly into the site's source code, NOT inside an iframe - they
 * return an empty 403 script when the code runs in an iframe, so every unit
 * showed 0 impressions. AdSlot now injects `html` into the main document
 * (see components/ads/ad-slot.tsx). The snippets below are the "JS async"
 * variants Adsterra added to the account for this.
 *
 * Rules (protect rankings and the ad account):
 *  - Banner / Native only. NO popunder, NO redirect, NO Social Bar.
 *  - Empty `html` or `enabled: false` renders nothing (safe default).
 *  - One unit per page while validating; add more slots once this serves.
 */
export type AdSlotId = "article-top" | "article-bottom" | "sidebar";

export interface AdSlotConfig {
  enabled: boolean;
  /** Network name, for your own bookkeeping only. */
  provider: "adsterra" | "monetag" | "aads" | "none";
  /** Raw HTML snippet from the network dashboard. Executed in the main document. */
  html: string;
  width: number;
  height: number;
  /** Show on mobile (<768px). Use 320x50 / 300x250 units for mobile. */
  mobile: boolean;
}

/** Master switch. Set false to turn every ad off instantly. */
export const ADS_ENABLED = true;

/**
 * Monetag floating formats. Retired 2026-12-17: the demand pool served
 * deceptive creatives (fake "security check" / "Download is ready" prompts).
 * Do not switch back to it. public/sw.js stays only because Monetag requires
 * it for site verification.
 */
export const FLOATING_AD = {
  enabled: false,
  provider: "monetag" as const,
  format: "vignette" as const,
  zone: "12509813",
  src: "https://n6wxm.com/vignette.min.js",
  paths: ["/blog/"],
  storageKey: "wk-ad-vignette",
};

export const AD_SLOTS: Record<AdSlotId, AdSlotConfig> = {
  // Adsterra Banner 300x250, ad unit 32887242 (site 6284094).
  // "JS async" code from Adsterra (added 2026-12-23) - runs in the main
  // document, NOT inside an iframe.
  "article-top": {
    enabled: true,
    provider: "adsterra",
    html: `<script data-cfasync="false">
  if (typeof atAsyncOptions !== 'object') var atAsyncOptions = [];
  atAsyncOptions.push({
    key: '59337f7148c72344151a6053045940e3',
    format: 'js',
    async: true,
    container: 'atContainer-59337f7148c72344151a6053045940e3',
    params: {},
  });
  var script = document.createElement('script');
  script.type = 'text/javascript';
  script.async = true;
  script.src = 'https://bauval.org/22/59337f7148c72344151a6053045940e3';
  script.fetchPriority = 'high';
  script.setAttribute('data-cfasync', 'false');
  document.getElementsByTagName('head')[0].appendChild(script);
</script>
<div id="atContainer-59337f7148c72344151a6053045940e3" style="min-width:300px;min-height:250px"></div>`,
    width: 300,
    height: 250,
    mobile: true,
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
