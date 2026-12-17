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
 * Monetag In-Page Push ("Pleasant tag", created 2026-12-16).
 * Floating in-page card, no redirect, no permission prompt.
 * Loaded by components/ads/in-page-push.tsx on `paths` only.
 * NOTE: public/sw.js is the Monetag site-verification file - never delete it.
 */
export const IN_PAGE_PUSH = {
  // OFF permanently (2026-12-17). Two creatives reviewed, both deceptive:
  //  - TW/HK IP: fake "安全验证 / security check" card
  //  - US IP:    fake "Download is ready / Tap to proceed" browser prompt
  // These are prohibited deceptive-ad patterns (fake system alerts, fake
  // download buttons). Serving them risks a Google "unsafe site" judgement on
  // a site whose rankings have only just stabilised. Do not re-enable.
  enabled: false,
  provider: "monetag" as const,
  zone: "12502707",
  src: "https://nap5k.com/tag.min.js",
  paths: ["/blog/"],
};

export const AD_SLOTS: Record<AdSlotId, AdSlotConfig> = {
  // Adsterra Banner 300x250, ad unit 32887242 (site 6284094), 2026-12-16.
  // Sits at the top of the article body so it reads as part of the flow.
  "article-top": {
    enabled: true,
    provider: "adsterra",
    html: `<script>
  atOptions = {
    'key' : '59337f7148c72344151a6053045940e3',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/59337f7148c72344151a6053045940e3"></script>`,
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
