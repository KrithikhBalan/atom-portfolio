import { useEffect, useRef } from 'react';

/**
 * Hardware-GPU-accelerated Hero-only ATOM AI TECH walkthrough backdrop.
 * Zero JavaScript frame decoding, zero ImageBitmap VRAM bloat, native silky 24fps playback.
 * Automatically pauses when scrolled past the Hero or when the browser tab is hidden.
 */
export function HeroWalkthroughBackdrop() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      video.pause();
      return;
    }

    const syncPlayback = () => {
      const heroVisible = window.scrollY < window.innerHeight * 1.05;
      if (document.hidden || !heroVisible) {
        video.pause();
      } else {
        video.play().catch(() => {
          // Autoplay silently ignored if blocked by browser policy
        });
      }
    };

    syncPlayback();
    window.addEventListener('scroll', syncPlayback, { passive: true });
    document.addEventListener('visibilitychange', syncPlayback);

    return () => {
      window.removeEventListener('scroll', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0E0B08]"
      style={{ contain: 'strict' }}
    >
      <video
        ref={videoRef}
        src="/hero-loop.mp4"
        poster="/hero-poster.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="h-full w-full object-cover object-center"
      />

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
