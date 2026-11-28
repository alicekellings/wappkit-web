import assert from "node:assert/strict";
import test from "node:test";

import {
  classifyResolution,
  effectiveDpi,
  judgeBackground,
  mmToPx,
  patchJpegDpi,
  sampleBackground,
  sheetGeometry,
} from "../lib/photo-audit";
import { getPhotoSpec } from "../lib/photo-specs";

const spec = getPhotoSpec("es-dni")!;

/** Builds a flat RGBA buffer, then optionally paints regions. */
function canvas(
  width: number,
  height: number,
  paint?: (x: number, y: number) => [number, number, number],
): Uint8ClampedArray {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [r, g, b] = paint ? paint(x, y) : [255, 255, 255];
      const i = (y * width + x) * 4;
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
      data[i + 3] = 255;
    }
  }
  return data;
}

test("es-dni converts to 307 × 378 px at 300 dpi", () => {
  assert.equal(mmToPx(spec.widthMm, spec.dpi), 307);
  assert.equal(mmToPx(spec.heightMm, spec.dpi), 378);
});

test("sheet geometry fills 10 × 15 cm with 12 copies", () => {
  const g = sheetGeometry(spec);
  assert.equal(g.photoW, 307);
  assert.equal(g.photoH, 378);
  assert.equal(g.sheetW, 1181);
  assert.equal(g.sheetH, 1772);
  assert.equal(g.cols * g.rows, 12);
  // 3 columns of 307 plus two 24 px gaps, centred on 1181.
  assert.equal(g.offsetX, Math.round((1181 - (3 * 307 + 2 * 24)) / 2));
  assert.equal(g.offsetY, Math.round((1772 - (4 * 378 + 3 * 24)) / 2));
  assert.ok(g.offsetX > 0 && g.offsetY > 0, "copies must not touch the paper edge");
});

test("a pure white crop reads as white and uniform", () => {
  const sample = sampleBackground(canvas(72, 89), 72, 89);
  const verdict = judgeBackground(sample)!;
  assert.equal(verdict.color, "white");
  assert.equal(verdict.uniformity, "uniform");
  assert.equal(verdict.tinted, false);
});

test("shoulders reaching the bottom edge are not counted as background", () => {
  // Regression: the prototype sampled the bottom band, so every portrait with
  // shoulders touching the frame was reported as uneven. p95 hit 289 on a clean
  // image. The bottom band must stay excluded.
  const data = canvas(72, 89, (_x, y) => (y > 89 * 0.7 ? [30, 40, 60] : [255, 255, 255]));
  const verdict = judgeBackground(sampleBackground(data, 72, 89))!;
  assert.equal(verdict.color, "white");
  assert.equal(verdict.uniformity, "uniform");
});

test("a grey backdrop is reported as near-white, not as white", () => {
  const data = canvas(72, 89, () => [245, 245, 245]);
  const verdict = judgeBackground(sampleBackground(data, 72, 89))!;
  assert.equal(verdict.color, "near-white");
});

test("a beige backdrop is reported as tinted and below pure white", () => {
  const data = canvas(72, 89, () => [250, 246, 232]);
  const verdict = judgeBackground(sampleBackground(data, 72, 89))!;
  // Luminance 245.8: above the not-white edge but under the pure-white floor,
  // and the channel spread flags the cast. Both must be reported.
  assert.equal(verdict.color, "near-white");
  assert.equal(verdict.tinted, true);
});

test("a side shadow is reported as uneven", () => {
  const data = canvas(72, 89, (x) => (x < 28 ? [215, 215, 215] : [255, 255, 255]));
  const sample = sampleBackground(data, 72, 89)!;
  const verdict = judgeBackground(sample)!;
  assert.ok(sample.p95 > 12, `expected p95 above 12, got ${sample.p95}`);
  assert.notEqual(verdict.uniformity, "uniform");
});

test("resolution bands follow the prototype thresholds", () => {
  assert.equal(classifyResolution(219), "low");
  assert.equal(classifyResolution(220), "tight");
  assert.equal(classifyResolution(296), "tight");
  assert.equal(classifyResolution(297), "ok");
});

test("effective dpi derives from the crop width, not the exported size", () => {
  // A crop 307 px wide matches 26 mm at exactly 300 dpi.
  assert.equal(effectiveDpi(307, spec), 300);
  assert.equal(effectiveDpi(153, spec), 149);
});

test("jpeg dpi patch writes the JFIF density field", () => {
  const jfif = new Uint8Array([
    0xff, 0xd8, // SOI
    0xff, 0xe0, 0x00, 0x10, // APP0, length 16
    0x4a, 0x46, 0x49, 0x46, 0x00, // "JFIF\0"
    0x01, 0x01, // version 1.1
    0x00, // units: none
    0x00, 0x01, // X density 1
    0x00, 0x01, // Y density 1
    0x00, 0x00, // no thumbnail
  ]);
  const out = patchJpegDpi(jfif.buffer as ArrayBuffer, 300);
  assert.equal(out[13], 1, "units must switch to dots per inch");
  assert.equal((out[14] << 8) | out[15], 300);
  assert.equal((out[16] << 8) | out[17], 300);
});

test("jpeg dpi patch leaves a non-JFIF buffer untouched", () => {
  const other = new Uint8Array([0xff, 0xd8, 0xff, 0xdb, 0x00, 0x04, 0x00, 0x00]);
  const out = patchJpegDpi(other.buffer as ArrayBuffer, 300);
  assert.deepEqual([...out], [...other]);
});
