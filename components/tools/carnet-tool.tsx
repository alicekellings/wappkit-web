"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, ImageUp, RotateCcw, ShieldCheck } from "lucide-react";

import {
  classifyResolution,
  effectiveDpi,
  judgeBackground,
  mmToPx,
  patchJpegDpi,
  sampleBackground,
  sheetGeometry,
  type BackgroundVerdict,
  type ResolutionVerdict,
} from "@/lib/photo-audit";
import { trackEvent } from "@/lib/analytics";
import type { PhotoSpec } from "@/lib/photo-specs";

/** Width of the crop viewport in CSS pixels. Height follows the spec ratio. */
const FRAME_WIDTH = 360;

type Report = {
  exportW: number;
  exportH: number;
  dpi: number;
  dpiVerdict: ResolutionVerdict;
  background: BackgroundVerdict | null;
  rgb: [number, number, number] | null;
  p95: number | null;
  bytes: number;
  headPct: number;
};

const CHECK_LABEL: Record<string, string> = {
  white: "Blanco",
  "near-white": "Casi blanco",
  "not-white": "No es blanco",
  uniform: "Uniforme",
  shadows: "Con sombras",
  irregular: "Irregular",
};

async function toJpeg(canvas: HTMLCanvasElement, dpi: number, quality: number) {
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", quality),
  );
  if (!blob) throw new Error("jpeg encoding failed");
  const patched = patchJpegDpi(await blob.arrayBuffer(), dpi);
  return new Blob([patched.buffer as ArrayBuffer], { type: "image/jpeg" });
}

function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function CarnetTool({ spec }: { spec: PhotoSpec }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  /** Last image already reported to analytics; the report recomputes on every pan. */
  const reportedRef = useRef<HTMLImageElement | null>(null);

  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [minScale, setMinScale] = useState(1);
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [guides, setGuides] = useState({ top: 0.14, chin: 0.86 });
  const [showGuides, setShowGuides] = useState(true);
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [busy, setBusy] = useState(false);

  const frameH = Math.round((FRAME_WIDTH * spec.heightMm) / spec.widthMm);
  const exportW = mmToPx(spec.widthMm, spec.dpi);
  const exportH = mmToPx(spec.heightMm, spec.dpi);

  /* ---------------- image loading ---------------- */

  const loadFromFile = useCallback(
    (file: File | null | undefined) => {
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        setError("Ese archivo no es una imagen.");
        return;
      }
      const url = URL.createObjectURL(file);
      const next = new Image();
      next.onload = () => {
        URL.revokeObjectURL(url);
        setImg(next);
        setError("");
        const fit = Math.max(FRAME_WIDTH / next.naturalWidth, frameH / next.naturalHeight);
        setMinScale(fit);
        setScale(fit);
        setOffset({ x: 0, y: 0 });
      };
      next.onerror = () => {
        URL.revokeObjectURL(url);
        setError("No se pudo leer la imagen. Prueba con un JPEG o un PNG.");
      };
      next.src = url;
    },
    [frameH],
  );

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const item = Array.from(items).find((i) => i.type.startsWith("image/"));
      if (item) loadFromFile(item.getAsFile());
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [loadFromFile]);

  /* ---------------- geometry ---------------- */

  const cropRect = useCallback(() => {
    const dw = (img?.naturalWidth ?? 0) * scale;
    const dh = (img?.naturalHeight ?? 0) * scale;
    const left = (FRAME_WIDTH - dw) / 2 + offset.x;
    const top = (frameH - dh) / 2 + offset.y;
    return {
      sx: -left / scale,
      sy: -top / scale,
      sw: FRAME_WIDTH / scale,
      sh: frameH / scale,
    };
  }, [img, scale, offset, frameH]);

  const renderPhoto = useCallback(() => {
    if (!img) return null;
    const r = cropRect();
    // Always export the physical size the DNI asks for (26 × 32 mm at 300 dpi).
    // Exporting the raw pixel count instead would be sharper but print at 22 × 27 mm
    // when the crop is thin, and an undersized photo is rejected at the counter.
    // Sharpness is reported separately, so the reader knows when to retake.
    const w = exportW;
    const h = exportH;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, r.sx, r.sy, r.sw, r.sh, 0, 0, w, h);
    return { canvas, w, h };
  }, [img, cropRect, exportW, spec]);

  /* ---------------- paint ---------------- */

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#eef1f5";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!img) return;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const left = (canvas.width - dw) / 2 + offset.x;
    const top = (canvas.height - dh) / 2 + offset.y;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, left, top, dw, dh);
  }, [img, scale, offset]);

  /* ---------------- pointer: drag, pinch ---------------- */

  const pts = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d: number; s: number } | null>(null);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const seatDrag = () => {
    const p = Array.from(pts.current.values())[0];
    if (p) drag.current = { x: p.x, y: p.y, ox: offset.x, oy: offset.y };
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (!img) return;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size === 2) {
      const [a, b] = Array.from(pts.current.values());
      pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), s: scale };
      drag.current = null;
    } else if (pts.current.size === 1) {
      drag.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pts.current.has(e.pointerId)) return;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pts.current.size >= 2 && pinch.current) {
      const [a, b] = Array.from(pts.current.values());
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > 12) {
        const next = pinch.current.s * (d / pinch.current.d);
        setScale(Math.min(Math.max(next, minScale), minScale * 4));
      }
      return;
    }

    if (!drag.current) return;
    setOffset({
      x: drag.current.ox + (e.clientX - drag.current.x),
      y: drag.current.oy + (e.clientY - drag.current.y),
    });
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pts.current.delete(e.pointerId);
    if (pts.current.size < 2) pinch.current = null;
    if (pts.current.size === 0) drag.current = null;
    else seatDrag();
  };

  const onWheel = (e: React.WheelEvent) => {
    if (!img) return;
    const next = scale * (e.deltaY < 0 ? 1.06 : 1 / 1.06);
    setScale(Math.min(Math.max(next, minScale), minScale * 4));
  };

  const dragGuide = (key: "top" | "chin") => (e: React.PointerEvent) => {
    e.stopPropagation();
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => {
      const host = stageRef.current;
      if (!host) return;
      const r = host.getBoundingClientRect();
      const f = Math.min(Math.max((ev.clientY - r.top) / r.height, 0.02), 0.98);
      setGuides((g) =>
        key === "top"
          ? { ...g, top: Math.min(f, g.chin - 0.15) }
          : { ...g, chin: Math.max(f, g.top + 0.15) },
      );
    };
    const up = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
  };

  /* ---------------- report ---------------- */

  useEffect(() => {
    if (!img) {
      setReport(null);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      const r = cropRect();
      const sampleW = 72;
      const sampleH = Math.round((sampleW * spec.heightMm) / spec.widthMm);
      const small = document.createElement("canvas");
      small.width = sampleW;
      small.height = sampleH;
      const sctx = small.getContext("2d", { willReadFrequently: true });
      if (!sctx) return;
      sctx.drawImage(img, r.sx, r.sy, r.sw, r.sh, 0, 0, sampleW, sampleH);
      const sample = sampleBackground(
        sctx.getImageData(0, 0, sampleW, sampleH).data,
        sampleW,
        sampleH,
      );
      const background = judgeBackground(sample);
      const dpi = effectiveDpi(r.sw, spec);

      const photo = renderPhoto();
      if (!photo || cancelled) return;
      const blob = await toJpeg(photo.canvas, spec.dpi, 0.92);
      if (cancelled) return;

      setReport({
        exportW: photo.w,
        exportH: photo.h,
        dpi,
        dpiVerdict: classifyResolution(dpi),
        background,
        rgb: sample ? sample.rgb : null,
        p95: sample ? sample.p95 : null,
        bytes: blob.size,
        headPct: Math.round((guides.chin - guides.top) * 100),
      });

      // One event per uploaded image. The report recomputes on every pan and zoom,
      // so without this guard a single photo would log dozens of rows and the
      // distribution of outcomes would be meaningless.
      if (reportedRef.current !== img) {
        reportedRef.current = img;
        trackEvent("carnet_audit_completed", {
          slot: spec.id,
          bg: background ? background.color : "unknown",
          uniform: background ? background.uniformity : "unknown",
          tinted: background && background.tinted ? "1" : "0",
          dpi_band: classifyResolution(dpi),
        });
      }
    }, 220);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [img, cropRect, renderPhoto, spec, guides]);

  /* ---------------- export ---------------- */

  const downloadPhoto = async () => {
    const photo = renderPhoto();
    if (!photo) return;
    setBusy(true);
    try {
      const blob = await toJpeg(photo.canvas, spec.dpi, 0.92);
      saveBlob(blob, `foto-carnet-${spec.widthMm}x${spec.heightMm}mm-${spec.dpi}dpi.jpg`);
      // An export is the strongest free-tool signal: the reader took the file to a printer.
      trackEvent("carnet_export_completed", {
        slot: spec.id,
        kind: "photo",
        dpi: String(spec.dpi),
      });
    } finally {
      setBusy(false);
    }
  };

  const downloadSheet = async () => {
    const photo = renderPhoto();
    if (!photo) return;
    setBusy(true);
    try {
      const g = sheetGeometry(spec);
      const sheet = document.createElement("canvas");
      sheet.width = g.sheetW;
      sheet.height = g.sheetH;
      const ctx = sheet.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, g.sheetW, g.sheetH);
      for (let row = 0; row < g.rows; row++) {
        for (let col = 0; col < g.cols; col++) {
          ctx.drawImage(
            photo.canvas,
            g.offsetX + col * (g.photoW + g.gap),
            g.offsetY + row * (g.photoH + g.gap),
            g.photoW,
            g.photoH,
          );
        }
      }
      const blob = await toJpeg(sheet, spec.dpi, 0.92);
      saveBlob(blob, `hoja-10x15-${g.cols * g.rows}-fotos-${spec.dpi}dpi.jpg`);
      trackEvent("carnet_export_completed", {
        slot: spec.id,
        kind: "sheet",
        dpi: String(spec.dpi),
      });
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    if (!img) return;
    setScale(minScale);
    setOffset({ x: 0, y: 0 });
    setGuides({ top: 0.14, chin: 0.86 });
  };

  /* ---------------- render ---------------- */

  const bgColor = report?.background?.color;
  const bgUniformity = report?.background?.uniformity;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
      <div className="rounded-[1.6rem] border bg-card p-4 md:p-6">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => loadFromFile(e.target.files?.[0])}
        />

        {!img ? (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              loadFromFile(e.dataTransfer.files?.[0]);
            }}
            className={`flex min-h-[320px] w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-12 text-center transition ${
              dragOver ? "border-orange-400 bg-orange-50" : "border-border bg-muted/30"
            }`}
          >
            <ImageUp className="h-8 w-8 text-muted-foreground" aria-hidden />
            <span className="font-heading text-lg text-foreground">Arrastra una foto aquí</span>
            <span className="text-sm text-muted-foreground">
              o pulsa para elegirla · también puedes pegarla con Ctrl + V
            </span>
            <span className="text-xs text-muted-foreground">JPEG o PNG, mínimo 500 px de lado</span>
          </button>
        ) : (
          <>
            <div
              ref={stageRef}
              className="relative mx-auto select-none overflow-hidden rounded-xl bg-[#eef1f5]"
              style={{
                width: FRAME_WIDTH,
                maxWidth: "100%",
                aspectRatio: `${spec.widthMm} / ${spec.heightMm}`,
                touchAction: "none",
                cursor: "grab",
              }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onWheel={onWheel}
            >
              <canvas
                ref={canvasRef}
                width={FRAME_WIDTH}
                height={frameH}
                className="h-full w-full"
                aria-label="Vista previa del recorte"
              />

              {showGuides ? (
                <>
                  <div
                    onPointerDown={dragGuide("top")}
                    style={{ top: `${guides.top * 100}%` }}
                    className="absolute left-0 right-0 -mt-px cursor-ns-resize border-t border-dashed border-orange-500/80"
                  >
                    <span className="absolute -top-2 left-2 rounded bg-orange-500 px-1 text-[10px] font-semibold text-white">
                      coronilla
                    </span>
                  </div>
                  <div
                    onPointerDown={dragGuide("chin")}
                    style={{ top: `${guides.chin * 100}%` }}
                    className="absolute left-0 right-0 -mt-px cursor-ns-resize border-t border-dashed border-orange-500/80"
                  >
                    <span className="absolute -top-2 left-2 rounded bg-orange-500 px-1 text-[10px] font-semibold text-white">
                      barbilla
                    </span>
                  </div>
                </>
              ) : null}

              <span className="pointer-events-none absolute bottom-2 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium text-white">
                {spec.widthMm} × {spec.heightMm} mm
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                Zoom
                <input
                  type="range"
                  min={1}
                  max={4}
                  step={0.01}
                  value={scale / minScale}
                  onChange={(e) => setScale(minScale * parseFloat(e.target.value))}
                  className="w-32 accent-orange-500"
                />
              </label>
              <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={showGuides}
                  onChange={(e) => setShowGuides(e.target.checked)}
                  className="accent-orange-500"
                />
                Guías
              </label>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                Centrar
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <ImageUp className="h-3.5 w-3.5" aria-hidden />
                Cambiar foto
              </button>
            </div>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              Mueve con el dedo o el ratón, acerca con dos dedos o la rueda. El marco no se deforma:
              mantiene 26:32.
            </p>
          </>
        )}

        {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      </div>

      <div className="flex flex-col gap-4">
        <div className="rounded-[1.6rem] border bg-card p-5 md:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-heading text-lg text-foreground">Comprobaciones</h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
              <ShieldCheck className="h-3 w-3" aria-hidden />
              en tu navegador
            </span>
          </div>

          {!report ? (
            <p className="mt-4 text-sm text-muted-foreground">
              Sube una foto para ver el tamaño final, la resolución y el estado del fondo.
            </p>
          ) : (
            <dl className="mt-4 divide-y divide-border/60 text-sm">
              <div className="flex items-start justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">Tamaño final</dt>
                <dd className="text-right font-medium text-foreground">
                  {report.exportW} × {report.exportH} px
                  <span className="block text-xs font-normal text-muted-foreground">
                    {spec.widthMm} × {spec.heightMm} mm a {spec.dpi} dpi
                  </span>
                </dd>
              </div>

              <div className="flex items-start justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">Resolución del recorte</dt>
                <dd className="text-right font-medium">
                  <span
                    className={
                      report.dpiVerdict === "low"
                        ? "text-red-600"
                        : report.dpiVerdict === "tight"
                          ? "text-amber-600"
                          : "text-emerald-700"
                    }
                  >
                    {report.dpi} dpi
                  </span>
                  <span className="block text-xs font-normal text-muted-foreground">
                    {report.dpiVerdict === "low"
                      ? "Insuficiente. Se ajusta a 26 × 32 mm, pero se verá blanda: repite la foto."
                      : report.dpiVerdict === "tight"
                        ? "Justo. Se ajusta a 26 × 32 mm sin problema."
                        : "Sobra resolución para imprimir."}
                  </span>
                </dd>
              </div>

              <div className="flex items-start justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">Color del fondo</dt>
                <dd className="text-right font-medium">
                  <span
                    className={
                      bgColor === "not-white"
                        ? "text-red-600"
                        : bgColor === "near-white" || report.background?.tinted
                          ? "text-amber-600"
                          : "text-emerald-700"
                    }
                  >
                    {bgColor ? CHECK_LABEL[bgColor] : "Sin datos"}
                    {report.background?.tinted ? " (con dominante)" : ""}
                  </span>
                  <span className="block text-xs font-normal text-muted-foreground">
                    {report.rgb ? `Mediana RGB ${report.rgb.join(", ")}` : ""}
                  </span>
                </dd>
              </div>

              <div className="flex items-start justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">Uniformidad</dt>
                <dd className="text-right font-medium">
                  <span
                    className={
                      bgUniformity === "irregular"
                        ? "text-red-600"
                        : bgUniformity === "shadows"
                          ? "text-amber-600"
                          : "text-emerald-700"
                    }
                  >
                    {bgUniformity ? CHECK_LABEL[bgUniformity] : "Sin datos"}
                  </span>
                  <span className="block text-xs font-normal text-muted-foreground">
                    {report.p95 !== null
                      ? `Desviación p95 en el borde: ${report.p95.toFixed(1)}`
                      : ""}
                  </span>
                </dd>
              </div>

              <div className="flex items-start justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">Peso del archivo</dt>
                <dd className="text-right font-medium text-foreground">
                  {Math.max(1, Math.round(report.bytes / 1024))} KB
                  <span className="block text-xs font-normal text-muted-foreground">
                    El DNI no publica un límite de peso.
                  </span>
                </dd>
              </div>

              <div className="flex items-start justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">Cabeza</dt>
                <dd className="text-right font-medium text-foreground">
                  {report.headPct}% del alto
                  <span className="block text-xs font-normal text-muted-foreground">
                    Orientativo. No es un requisito publicado.
                  </span>
                </dd>
              </div>
            </dl>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={downloadPhoto}
            disabled={!img || busy}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Download className="h-4 w-4" aria-hidden />
            Descargar la foto ({exportW} × {exportH} px, {spec.dpi} dpi)
          </button>
          <button
            type="button"
            onClick={downloadSheet}
            disabled={!img || busy}
            className="inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
          >
            Descargar hoja 10 × 15 (12 copias)
          </button>
          <p className="text-center text-xs text-muted-foreground">
            Gratis y sin marca de agua. La imagen no se sube a ningún servidor.
          </p>
        </div>
      </div>
    </div>
  );
}
