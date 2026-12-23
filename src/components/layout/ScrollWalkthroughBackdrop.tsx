import { useEffect, useRef } from 'react';

const TOTAL_FRAMES = 330;
const BITMAP_RADIUS = 20; // keep ±20 frames decoded (~80 MB VRAM instead of 1.2 GB!)
const MAX_CONCURRENT_FETCH = 6;
const MAX_CONCURRENT_DECODE = 4;

function getFrameUrl(index: number): string {
  const num = String(index + 1).padStart(3, '0');
  return `/scroll-frames/frame_${num}.webp`;
}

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

/**
 * Zero-lag scroll-scrubbed walkthrough backdrop.
 * - Stores all 330 compressed WebP frames as lightweight Blobs (~12 MB RAM).
 * - Maintains a sliding-window ImageBitmap VRAM cache (±20 frames around scroll position).
 * - Caches scrollHeight via ResizeObserver (ZERO layout reflow during scroll events).
 * - Uses VSync-aligned rAF that pauses automatically when scroll settles.
 */
export function ScrollWalkthroughBackdrop() {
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
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    let targetProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    let currentProgress = targetProgress;
    let lastDrawnIdx = -1;
    let rafId = 0;
    let activeDecodes = 0;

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

    const manageBitmapWindow = (centerIdx: number) => {
      // 1. Evict far-away GPU bitmaps to keep VRAM tiny & prevent GC stalls
      for (const [idx, bmp] of bitmaps) {
        if (Math.abs(idx - centerIdx) > BITMAP_RADIUS + 8 && idx !== 0 && idx !== TOTAL_FRAMES - 1) {
          bmp.close();
          bitmaps.delete(idx);
        }
      }

      // 2. Decode closest missing frames within window
      if (activeDecodes >= MAX_CONCURRENT_DECODE) return;
      const candidates: number[] = [];
      for (let d = 0; d <= BITMAP_RADIUS; d++) {
        const fwd = centerIdx + d;
        const bwd = centerIdx - d;
        if (fwd < TOTAL_FRAMES && blobs[fwd] && !bitmaps.has(fwd) && !decoding.has(fwd)) {
          candidates.push(fwd);
        }
        if (d > 0 && bwd >= 0 && blobs[bwd] && !bitmaps.has(bwd) && !decoding.has(bwd)) {
          candidates.push(bwd);
        }
      }

      for (const idx of candidates) {
        if (activeDecodes >= MAX_CONCURRENT_DECODE) break;
        const blob = blobs[idx];
        if (!blob) continue;
        decoding.add(idx);
        activeDecodes++;
        createImageBitmap(blob)
          .then((bmp) => {
            decoding.delete(idx);
            activeDecodes--;
            if (cancelled) {
              bmp.close();
              return;
            }
            bitmaps.set(idx, bmp);
            const currCenter = Math.round(currentProgress * (TOTAL_FRAMES - 1));
            if (lastDrawnIdx === -1 || Math.abs(idx - currCenter) < Math.abs(lastDrawnIdx - currCenter)) {
              drawNearest(currCenter, true);
            }
            manageBitmapWindow(currCenter);
          })
          .catch(() => {
            decoding.delete(idx);
            activeDecodes--;
          });
      }
    };

    const startLoop = () => {
      if (rafId !== 0 || cancelled) return;
      rafId = requestAnimationFrame(tick);
    };

    const tick = () => {
      rafId = 0;
      if (cancelled) return;

      const diff = targetProgress - currentProgress;
      if (reducedMotion || Math.abs(diff) < 0.0005) {
        currentProgress = targetProgress;
      } else {
        currentProgress += diff * 0.18;
      }

      const idx = Math.round(currentProgress * (TOTAL_FRAMES - 1));
      manageBitmapWindow(idx);
      drawNearest(idx, false);

      // Keep running ONLY while animating toward scroll target (zero idle CPU/GPU drain!)
      if (Math.abs(targetProgress - currentProgress) >= 0.0005) {
        rafId = requestAnimationFrame(tick);
      }
    };

    // Prioritized blob preload (compressed ~35 KB each, ~12 MB total)
    const order: number[] = [];
    const seen = new Set<number>();
    const add = (i: number) => {
      if (i >= 0 && i < TOTAL_FRAMES && !seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    };
    const initialIdx = Math.round(targetProgress * (TOTAL_FRAMES - 1));
    add(initialIdx);
    add(0);
    for (let d = 1; d <= 12; d++) {
      if (initialIdx + d < TOTAL_FRAMES) add(initialIdx + d);
      if (initialIdx - d >= 0) add(initialIdx - d);
    }
    for (let i = 0; i < TOTAL_FRAMES; i += 10) add(i);
    add(TOTAL_FRAMES - 1);
    for (let i = 0; i < TOTAL_FRAMES; i += 3) add(i);
    for (let i = 0; i < TOTAL_FRAMES; i++) add(i);

    let cursor = 0;
    const fetchNext = () => {
      if (cancelled || cursor >= order.length) return;
      const idx = order[cursor++];
      fetch(getFrameUrl(idx))
        .then((res) => (res.ok ? res.blob() : null))
        .then((blob) => {
          if (cancelled) return;
          if (blob) {
            blobs[idx] = blob;
            const currCenter = Math.round(currentProgress * (TOTAL_FRAMES - 1));
            if (Math.abs(idx - currCenter) <= BITMAP_RADIUS || lastDrawnIdx === -1) {
              manageBitmapWindow(currCenter);
            }
          }
          fetchNext();
        })
        .catch(() => {
          if (!cancelled) fetchNext();
        });
    };

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      canvas.width = Math.max(1, vw);
      canvas.height = Math.max(1, vh);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      targetProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      lastDrawnIdx = -1;
      drawNearest(Math.round(currentProgress * (TOTAL_FRAMES - 1)), true);
    };

    const onScroll = () => {
      // ZERO scrollHeight read here -> ZERO layout reflow!
      targetProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      startLoop();
    };

    const bodyObserver = new ResizeObserver(() => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    });
    bodyObserver.observe(document.body);

    const canvasObserver = new ResizeObserver(() => resize());
    canvasObserver.observe(canvas);

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    for (let c = 0; c < MAX_CONCURRENT_FETCH; c++) fetchNext();
    startLoop();

    return () => {
      cancelled = true;
      if (rafId !== 0) cancelAnimationFrame(rafId);
      bodyObserver.disconnect();
      canvasObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      for (const bmp of bitmaps.values()) bmp.close();
      bitmaps.clear();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0B0907]"
      style={{ contain: 'strict', transform: 'translateZ(0)' }}
    >
      <canvas ref={canvasRef} className="h-full w-full block" />

      {/* Lightweight smoked-obsidian gradient scrim */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#090806]/32 via-[#090806]/12 to-[#090806]/38" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 55% 48%, rgba(11, 9, 7, 0.04) 0%, rgba(8, 7, 5, 0.34) 100%)',
        }}
      />
    </div>
  );
}
