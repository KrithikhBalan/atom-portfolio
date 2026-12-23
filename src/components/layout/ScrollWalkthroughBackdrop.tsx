import { useEffect, useRef } from 'react';

const TOTAL_FRAMES = 264;
const PACK_COUNT = 5;
const BITMAP_RADIUS = 16; // keep ±16 frames decoded (~60 MB VRAM max!)
const MAX_CONCURRENT_DECODE = 4;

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
 * High-speed CDN-optimized scroll-scrubbed walkthrough backdrop.
 * - Loads 5 progressive binary WebP packs instead of 330 separate HTTP requests!
 * - pack_0.bin (~1 MB) delivers evenly spaced keyframes across the entire 22s journey immediately.
 * - Sliding-window ImageBitmap VRAM cache keeps GPU memory tiny (~60 MB) with zero idle CPU drain.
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
      for (const [idx, bmp] of bitmaps) {
        if (Math.abs(idx - centerIdx) > BITMAP_RADIUS + 8 && idx !== 0 && idx !== TOTAL_FRAMES - 1) {
          bmp.close();
          bitmaps.delete(idx);
        }
      }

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

      // Always keep frame 0 & final frame ready for instant top/bottom view
      if (blobs[0] && !bitmaps.has(0) && !decoding.has(0)) candidates.unshift(0);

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
      if (reducedMotion || Math.abs(diff) < 0.0006) {
        currentProgress = targetProgress;
      } else {
        currentProgress += diff * 0.2;
      }

      const idx = Math.round(currentProgress * (TOTAL_FRAMES - 1));
      manageBitmapWindow(idx);
      drawNearest(idx, false);

      if (Math.abs(targetProgress - currentProgress) >= 0.0006) {
        rafId = requestAnimationFrame(tick);
      }
    };

    // Fetch pack_0 (coarse full-timeline keyframes) FIRST for instant render, then parallel pack_1..4
    const loadPack = (packIdx: number) =>
      fetch(`/scroll-packs/pack_${packIdx}.bin`)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => {
          if (cancelled || !buf) return;
          const entries = parsePack(buf);
          for (const { idx, blob } of entries) {
            blobs[idx] = blob;
          }
          const currCenter = Math.round(currentProgress * (TOTAL_FRAMES - 1));
          manageBitmapWindow(currCenter);
          drawNearest(currCenter, lastDrawnIdx === -1);
        })
        .catch(() => {
          // silently ignore network hiccup
        });

    loadPack(0).then(() => {
      if (cancelled) return;
      for (let p = 1; p < PACK_COUNT; p++) {
        loadPack(p);
      }
    });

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

      {/* Balanced dark tint scrim so bright sunlight windows never wash out white/gold typography */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080604]/40 via-[#080604]/24 to-[#080604]/48" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 55% 48%, rgba(8, 6, 4, 0.12) 0%, rgba(6, 5, 3, 0.44) 100%)',
        }}
      />
    </div>
  );
}
