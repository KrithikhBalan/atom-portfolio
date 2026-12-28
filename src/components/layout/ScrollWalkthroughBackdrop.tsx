import { useEffect, useRef } from 'react';

const TOTAL_FRAMES = 264;
const PACK_COUNT = 5;
const BITMAP_RADIUS = 12;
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
 * Hero-only luxury office walkthrough backdrop.
 * Scoped strictly inside the first viewport (absolute inset-0) so below-the-fold
 * corporate sections sit on crisp, lag-free white and warm alabaster surfaces.
 * Scrubs gently as the visitor scrolls past the hero, with a calm ambient loop
 * when stationary at the top of the page.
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
    let rafId = 0;
    let activeDecodes = 0;
    let lastTick = performance.now();
    let ambientProgress = 0;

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
        if (Math.abs(idx - centerIdx) > BITMAP_RADIUS + 6 && idx !== 0) {
          bmp.close();
          bitmaps.delete(idx);
        }
      }

      if (activeDecodes >= MAX_CONCURRENT_DECODE) return;
      for (let d = 0; d <= BITMAP_RADIUS; d++) {
        if (activeDecodes >= MAX_CONCURRENT_DECODE) break;
        const candidates = d === 0 ? [centerIdx] : [centerIdx + d, centerIdx - d];
        for (const idx of candidates) {
          if (activeDecodes >= MAX_CONCURRENT_DECODE) break;
          if (idx < 0 || idx >= TOTAL_FRAMES || !blobs[idx] || bitmaps.has(idx) || decoding.has(idx)) {
            continue;
          }
          const blob = blobs[idx]!;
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
              if (lastDrawnIdx === -1) {
                drawNearest(centerIdx, true);
              }
            })
            .catch(() => {
              decoding.delete(idx);
              activeDecodes--;
            });
        }
      }
    };

    const loadPack = (packIdx: number) =>
      fetch(`/scroll-packs/pack_${packIdx}.bin`)
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .then((buf) => {
          if (cancelled || !buf) return;
          for (const { idx, blob } of parsePack(buf)) {
            blobs[idx] = blob;
          }
          manageBitmapWindow(currentIdx);
          if (lastDrawnIdx === -1) drawNearest(currentIdx, true);
        })
        .catch(() => {});

    // Load coarse keyframes first, then remaining packs
    loadPack(0).then(() => {
      if (cancelled) return;
      for (let p = 1; p < PACK_COUNT; p++) loadPack(p);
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
      const dt = Math.min(0.05, (now - lastTick) / 1000);
      lastTick = now;

      const heroHeight = Math.max(1, vh);
      const scrollY = window.scrollY;

      // Only animate while hero is actually visible on screen (zero cost below the fold!)
      if (scrollY < heroHeight * 1.15) {
        if (!reducedMotion) {
          // Gentle slow forward glide across the 22s luxury walkthrough
          ambientProgress = (ambientProgress + dt / 26) % 1;
        }
        const scrollRatio = Math.min(1, Math.max(0, scrollY / heroHeight));
        const blended = reducedMotion ? 0 : Math.min(1, scrollRatio * 0.45 + ambientProgress * 0.55);
        currentIdx = Math.round(blended * (TOTAL_FRAMES - 1));
        manageBitmapWindow(currentIdx);
        drawNearest(currentIdx, false);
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
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0F0E0B]">
      <canvas ref={canvasRef} className="h-full w-full block" />
      {/* Executive gradient scrim ensuring crisp white headline contrast on left */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(11,10,8,0.88) 0%, rgba(11,10,8,0.68) 48%, rgba(11,10,8,0.34) 100%)',
        }}
      />
      {/* Subtle bottom vignette that hands off gracefully to the white corporate body */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0A08]/85 to-transparent" />
    </div>
  );
}
