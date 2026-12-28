import { useEffect, useRef } from 'react';

const TOTAL_FRAMES = 264;
const PACK_COUNT = 5;
const BITMAP_RADIUS = 10;
const FRAME_INTERVAL_MS = 1000 / 12; // exact native 12fps of packed frames (avoids 5x wasted redraws!)

function drawCover(
  ctx: CanvasRenderingContext2D,
  bitmap: ImageBitmap,
  cw: number,
  ch: number
) {
  const iw = bitmap.width;
  const ih = bitmap.height;
  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) * 0.5;
  const dy = (ch - dh) * 0.5;
  ctx.drawImage(bitmap, dx, dy, dw, dh);
}

function parsePack(buffer: ArrayBuffer): Array<{ idx: number; blob: Blob }> {
  const view = new DataView(buffer);
  const count = view.getUint32(0, true);
  const entries: Array<{ idx: number; blob: Blob }> = [];
  let offset = 4;

  for (let i = 0; i < count; i++) {
    const idx = view.getUint32(offset, true);
    const len = view.getUint32(offset + 4, true);
    offset += 8;
    const slice = buffer.slice(offset, offset + len);
    entries.push({ idx, blob: new Blob([slice], { type: 'image/webp' }) });
    offset += len;
  }
  return entries;
}

/**
 * Zero-lag Hero-only ATOM AI TECH office walkthrough backdrop.
 * - Matches the exact native 12fps cadence of the 5 CDN packs (zero wasted 60fps redraws).
 * - Decodes only 1 bitmap at a time inside a small ±10 frame VRAM window.
 * - Pauses automatically when tab is hidden or scrolled past the Hero section.
 */
export function HeroWalkthroughBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: false });
    if (!canvas || !ctx) return;

    const blobs: (Blob | null)[] = Array.from({ length: TOTAL_FRAMES }, () => null);
    const bitmaps = new Map<number, ImageBitmap>();
    const decoding = new Set<number>();

    let cancelled = false;
    let vw = canvas.clientWidth || window.innerWidth;
    let vh = canvas.clientHeight || window.innerHeight;
    let currentIdx = 0;
    let lastDrawnIdx = -1;
    let lastFrameStep = -1;
    let lastManagedIdx = -1;
    let rafId = 0;
    let isDecoding = false;
    let ambientMs = 0;
    let lastNow = performance.now();

    const drawNearest = (targetIdx: number, force = false) => {
      if (cancelled) return;
      let chosen = -1;
      let bestDist = Infinity;

      for (const idx of bitmaps.keys()) {
        const d = Math.abs(idx - targetIdx);
        if (d < bestDist) {
          bestDist = d;
          chosen = idx;
          if (d === 0) break;
        }
      }

      if (chosen !== -1 && (force || chosen !== lastDrawnIdx)) {
        const bmp = bitmaps.get(chosen);
        if (bmp) {
          lastDrawnIdx = chosen;
          drawCover(ctx, bmp, vw, vh);
        }
      }
    };

    const decodeNext = (centerIdx: number) => {
      if (cancelled || isDecoding) return;

      // Evict far-away bitmaps to keep VRAM minimal
      for (const [idx, bmp] of bitmaps) {
        if (Math.abs(idx - centerIdx) > BITMAP_RADIUS + 6 && idx !== 0) {
          bmp.close();
          bitmaps.delete(idx);
        }
      }

      let pick = -1;
      for (let d = 0; d <= BITMAP_RADIUS; d++) {
        const fwd = (centerIdx + d) % TOTAL_FRAMES;
        if (blobs[fwd] && !bitmaps.has(fwd) && !decoding.has(fwd)) {
          pick = fwd;
          break;
        }
      }
      if (pick === -1 && blobs[0] && !bitmaps.has(0) && !decoding.has(0)) pick = 0;
      if (pick === -1) return;

      const blob = blobs[pick]!;
      decoding.add(pick);
      isDecoding = true;
      createImageBitmap(blob)
        .then((bmp) => {
          decoding.delete(pick);
          isDecoding = false;
          if (cancelled) {
            bmp.close();
            return;
          }
          bitmaps.set(pick, bmp);
          if (lastDrawnIdx === -1) drawNearest(centerIdx, true);
          decodeNext(currentIdx);
        })
        .catch(() => {
          decoding.delete(pick);
          isDecoding = false;
        });
    };

    const loadPack = (packIdx: number) =>
      fetch(`/scroll-packs/pack_${packIdx}.bin`)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => {
          if (cancelled || !buf) return;
          for (const { idx, blob } of parsePack(buf)) {
            blobs[idx] = blob;
          }
          decodeNext(currentIdx);
        })
        .catch(() => {});

    // Load coarse full-timeline keyframes (1.13 MB) first, then stream remaining packs gently
    loadPack(0).then(() => {
      if (cancelled || reducedMotion) return;
      for (let p = 1; p < PACK_COUNT; p++) {
        setTimeout(() => {
          if (!cancelled) loadPack(p);
        }, p * 250);
      }
    });

    const resize = () => {
      vw = canvas.clientWidth || window.innerWidth;
      vh = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, vw);
      canvas.height = Math.max(1, vh);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      lastDrawnIdx = -1;
      drawNearest(currentIdx, true);
    };

    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(100, now - lastNow);
      lastNow = now;

      // Pause completely when tab is hidden or user scrolled past the Hero
      if (!document.hidden && window.scrollY < vh * 1.05 && !reducedMotion) {
        ambientMs = (ambientMs + dt) % (TOTAL_FRAMES * FRAME_INTERVAL_MS);
        const step = Math.floor(ambientMs / FRAME_INTERVAL_MS);
        if (step !== lastFrameStep) {
          lastFrameStep = step;
          currentIdx = step;
          if (Math.abs(currentIdx - lastManagedIdx) >= 1) {
            lastManagedIdx = currentIdx;
            decodeNext(currentIdx);
          }
          drawNearest(currentIdx, false);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      for (const bmp of bitmaps.values()) bmp.close();
      bitmaps.clear();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0F0E0B]"
      style={{ contain: 'strict', transform: 'translateZ(0)' }}
    >
      <canvas ref={canvasRef} className="h-full w-full block" />
      {/* Light natural scrim — keeps the golden entrance bright, lush & crisp like the approved screenshot */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(11,9,7,0.42) 0%, rgba(11,9,7,0.18) 52%, rgba(11,9,7,0.08) 100%)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#090806]/36 via-transparent to-[#090806]/34" />
    </div>
  );
}
