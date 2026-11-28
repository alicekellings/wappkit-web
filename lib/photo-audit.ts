/**
 * Audit helpers for ID photos.
 *
 * Deliberately does not reuse `analyzePixels` from `image-audit.ts`. That function
 * samples all four border bands, which is right for a marketplace shot where the
 * product floats in the middle, and wrong for an ID photo: the shoulders always
 * reach the bottom edge, so the bottom band is subject, not background. Sampling it
 * made every valid portrait read as "uneven background" — measured p95 289 on a
 * clean test image before the band was excluded.
 *
 * The thresholds below are the ones the prototype was verified against. Do not
 * retune them without re-running `prototypes/carnet-photo` against the same images.
 */

import type { PhotoSpec } from "@/lib/photo-specs";
import { PRINT_SHEET, mmToPx } from "@/lib/photo-specs";

/** Border band width, as a fraction of the sampled crop. */
const BAND = 0.06;
/** Side bands only run down this fraction of the height; below it, shoulders start. */
const SIDE_BAND_HEIGHT = 0.55;

const UNIFORMITY_OK = 12;
const UNIFORMITY_BAD = 20;
const WHITE_MIN = 250;
const WHITE_EDGE = 240;

export type BackgroundSample = {
  /** Median RGB of the border band. */
  rgb: [number, number, number];
  /** Rec. 709 luminance of that median, 0–255. */
  lum: number;
  /** Max minus min channel of the median: 0 means neutral grey, high means a tint. */
  spread: number;
  /** 95th percentile of per-pixel distance to the median. */
  p95: number;
  samples: number;
};

export type BackgroundVerdict = {
  color: "white" | "near-white" | "not-white";
  uniformity: "uniform" | "shadows" | "irregular";
  /** True when the median carries a visible colour cast. */
  tinted: boolean;
};

/**
 * Reads the border band of an already-downscaled crop.
 *
 * Takes raw RGBA rather than a canvas so the caller controls where the pixels come
 * from — the browser component draws a 72 px-wide copy of the crop, tests pass a
 * synthetic buffer.
 */
export function sampleBackground(
  data: Uint8ClampedArray,
  width: number,
  height: number,
): BackgroundSample | null {
  const bx = Math.max(2, Math.round(width * BAND));
  const by = Math.max(2, Math.round(height * BAND));
  const sideLimit = height * SIDE_BAND_HEIGHT;

  const r: number[] = [];
  const g: number[] = [];
  const b: number[] = [];

  for (let y = 0; y < height; y++) {
    const topBand = y < by;
    const sideBand = y < sideLimit;
    for (let x = 0; x < width; x++) {
      if (!topBand && !(sideBand && (x < bx || x >= width - bx))) continue;
      const i = (y * width + x) * 4;
      r.push(data[i]);
      g.push(data[i + 1]);
      b.push(data[i + 2]);
    }
  }

  if (!r.length) return null;

  const median = (arr: number[]) => {
    const sorted = arr.slice().sort((m, n) => m - n);
    return sorted[Math.floor(sorted.length / 2)];
  };

  const mr = median(r);
  const mg = median(g);
  const mb = median(b);

  const distances = new Array<number>(r.length);
  for (let i = 0; i < r.length; i++) {
    const dr = r[i] - mr;
    const dg = g[i] - mg;
    const db = b[i] - mb;
    distances[i] = Math.sqrt(dr * dr + dg * dg + db * db);
  }
  distances.sort((m, n) => m - n);
  const p95 = distances[Math.floor(distances.length * 0.95)] ?? 0;

  return {
    rgb: [mr, mg, mb],
    lum: 0.2126 * mr + 0.7152 * mg + 0.0722 * mb,
    spread: Math.max(mr, mg, mb) - Math.min(mr, mg, mb),
    p95,
    samples: r.length,
  };
}

export function judgeBackground(sample: BackgroundSample | null): BackgroundVerdict | null {
  if (!sample) return null;
  const color: BackgroundVerdict["color"] =
    sample.lum < WHITE_EDGE ? "not-white" : sample.lum < WHITE_MIN ? "near-white" : "white";
  const uniformity: BackgroundVerdict["uniformity"] =
    sample.p95 > UNIFORMITY_BAD
      ? "irregular"
      : sample.p95 > UNIFORMITY_OK
        ? "shadows"
        : "uniform";
  return { color, uniformity, tinted: sample.spread > 12 };
}

/** Print resolution implied by the pixels available across the crop. */
export function effectiveDpi(cropWidthPx: number, spec: PhotoSpec): number {
  return Math.round((cropWidthPx * 25.4) / spec.widthMm);
}

export type ResolutionVerdict = "ok" | "tight" | "low";

export function classifyResolution(dpi: number): ResolutionVerdict {
  if (dpi < 220) return "low";
  if (dpi < 297) return "tight";
  return "ok";
}

export { mmToPx };

/** Geometry of the 10 × 15 cm sheet, in pixels at the spec's dpi. */
export function sheetGeometry(spec: PhotoSpec) {
  const photoW = mmToPx(spec.widthMm, spec.dpi);
  const photoH = mmToPx(spec.heightMm, spec.dpi);
  const gap = mmToPx(PRINT_SHEET.gapMm, spec.dpi);
  const sheetW = mmToPx(PRINT_SHEET.widthMm, spec.dpi);
  const sheetH = mmToPx(PRINT_SHEET.heightMm, spec.dpi);
  const { cols, rows } = PRINT_SHEET;
  const totalW = cols * photoW + (cols - 1) * gap;
  const totalH = rows * photoH + (rows - 1) * gap;

  return {
    photoW,
    photoH,
    gap,
    sheetW,
    sheetH,
    cols,
    rows,
    offsetX: Math.round((sheetW - totalW) / 2),
    offsetY: Math.round((sheetH - totalH) / 2),
  };
}

/**
 * Rewrites the JFIF APP0 segment so the JPEG carries a real dpi.
 *
 * Canvas exports leave the density field at 72 or unset; a print shop that reads it
 * would scale a 26 mm photo to 108 mm. Nothing else in the file is touched.
 */
export function patchJpegDpi(buffer: ArrayBuffer, dpi: number): Uint8Array {
  const out = new Uint8Array(buffer);
  if (out[0] !== 0xff || out[1] !== 0xd8) return out;

  let i = 2;
  while (i < out.length - 16) {
    if (out[i] !== 0xff) break;
    const marker = out[i + 1];
    const len = (out[i + 2] << 8) | out[i + 3];

    if (marker === 0xe0) {
      const p = i + 4;
      const isJfif =
        out[p] === 0x4a && out[p + 1] === 0x46 && out[p + 2] === 0x49 && out[p + 3] === 0x46;
      if (isJfif) {
        out[p + 7] = 1; // units: dots per inch
        out[p + 8] = (dpi >> 8) & 0xff;
        out[p + 9] = dpi & 0xff;
        out[p + 10] = (dpi >> 8) & 0xff;
        out[p + 11] = dpi & 0xff;
        return out;
      }
    }

    if (marker === 0xda) break; // start of scan, no more headers
    i += 2 + len;
  }

  return out;
}
