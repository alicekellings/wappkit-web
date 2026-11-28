/**
 * ID-photo specifications (Spain, first locale of the /es/ cluster).
 *
 * Kept separate from `image-specs.ts` on purpose. That model describes a marketplace
 * slot: a minimum long edge, a recommended square, a file-size ceiling. An ID photo
 * needs the opposite kind of number — an exact width and height in millimetres —
 * and running it through the marketplace audit produces false failures.
 *
 * Only entries whose `status` is "verified" may reach production. A wrong millimetre
 * here does not cost a conversion, it costs the reader a wasted trip to the office.
 * `prototypes/carnet-photo/specs.json` is the upstream of this file; pasaporte and
 * visado stay out until their official text is checked.
 */

export type PhotoSpecStatus = "verified" | "partial" | "unverified";

export type PhotoSpec = {
  id: string;
  country: string;
  label: string;
  /** Printed width in millimetres, the short side. */
  widthMm: number;
  /** Printed height in millimetres, the long side. */
  heightMm: number;
  dpi: number;
  backgroundHex: string;
  status: PhotoSpecStatus;
  source: { label: string; url: string; consulted: string };
};

export const PHOTO_SPECS: PhotoSpec[] = [
  {
    id: "es-dni",
    country: "ES",
    label: "DNI España (primera inscripción y renovación)",
    widthMm: 26,
    heightMm: 32,
    dpi: 300,
    backgroundHex: "#FFFFFF",
    status: "verified",
    source: {
      label:
        "Ministerio del Interior — Documentación necesaria para la tramitación del DNI",
      url: "https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/dni/documentacion-necesaria-para-su-tramitacion/",
      consulted: "2026-11-27",
    },
  },
];

export function getPhotoSpec(id: string): PhotoSpec | undefined {
  return PHOTO_SPECS.find((spec) => spec.id === id);
}

/** Millimetres to pixels at a given print resolution. */
export function mmToPx(mm: number, dpi: number): number {
  return Math.round((mm / 25.4) * dpi);
}

/**
 * 10 × 15 cm photo paper, which is what a home printer or a pharmacy kiosk takes.
 * The 12-up grid leaves 2 mm between copies so a cut does not eat the neighbour.
 */
export const PRINT_SHEET = {
  widthMm: 100,
  heightMm: 150,
  cols: 3,
  rows: 4,
  gapMm: 2,
} as const;

/**
 * Resolution bands used by the audit. 300 dpi is the target; below 220 the print
 * turns visibly soft and the reader should retake the photo rather than upscale it.
 */
export const DPI_FLOOR = 220;
export const DPI_TARGET = 297;

/** Border band used for the background test, as a fraction of the crop. */
export const BACKGROUND_BAND = 0.06;

/** Mean per-channel deviation above which the background stops being "uniform". */
export const BACKGROUND_UNIFORMITY_MAX = 12;
