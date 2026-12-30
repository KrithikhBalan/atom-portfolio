import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/**
 * Circular scroll-progress "Back to top" button (warm obsidian & champagne-gold theme).
 * - Fills clockwise with a subtle bronze/gold pie wedge + thin progress ring as the user scrolls.
 * - Shows crisp live percentage (1%–96%), swapping to an upward arrow at the bottom (>= 97%) or on hover.
 * - Displays a sleek "Back to top" tooltip pill on hover.
 * - Caches scrollHeight via ResizeObserver to avoid layout thrashing.
 */
export function ScrollProgressButton() {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const compute = () => {
      const y = window.scrollY;
      setVisible(y > 120);
      const next = Math.min(100, Math.max(0, Math.round((y / maxScroll) * 100)));
      setPercent((prev) => (prev === next ? prev : next));
    };

    const observer = new ResizeObserver(() => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      compute();
    });
    observer.observe(document.body);

    const onResize = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      compute();
    };

    compute();
    window.addEventListener('scroll', compute, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', compute);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const showArrow = hovered || percent >= 97;
  const radius = 25;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percent / 100) * circumference;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.75, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.75, y: 12 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-40 flex items-center"
        >
          {/* Hover tooltip pill */}
          <AnimatePresence>
            {hovered && (
              <motion.span
                initial={{ opacity: 0, x: 8, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 8, scale: 0.95 }}
                transition={{ duration: 0.16 }}
                className="pointer-events-none mr-3 relative hidden sm:inline-flex items-center whitespace-nowrap rounded-lg bg-[#16130E] px-3 py-1.5 text-xs font-semibold text-[#FAF6EE] border border-[#D9A438]/35 shadow-lg"
              >
                Back to top
                <span
                  aria-hidden="true"
                  className="absolute -right-1 top-1/2 -translate-y-1/2 h-2 w-2 rotate-45 bg-[#16130E] border-r border-t border-[#D9A438]/35"
                />
              </motion.span>
            )}
          </AnimatePresence>

          {/* Circular pie-fill + progress ring button */}
          <button
            type="button"
            onClick={scrollToTop}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            aria-label={`Back to top (${percent}% scrolled)`}
            className="group relative flex h-14 w-14 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A438] focus-visible:ring-offset-2"
          >
            {/* Outer delicate dashed ring (matches reference!) */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-1.5 rounded-full border border-dashed transition-all duration-300 ${
                showArrow
                  ? 'border-[#D9A438]/75 scale-100 opacity-100'
                  : 'border-[#BA8520]/45 scale-95 opacity-80'
              }`}
            />

            {/* Pie-fill progress disc */}
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full shadow-[0_10px_28px_rgba(20,16,11,0.38)] transition-transform duration-200 group-hover:scale-105 group-active:scale-95"
              style={{
                background: `conic-gradient(${
                  percent >= 97 ? '#946611' : 'rgba(186, 133, 32, 0.72)'
                } ${percent * 3.6}deg, #16130E ${percent * 3.6}deg 360deg)`,
              }}
            />

            {/* Crisp outer SVG stroke progress ring */}
            <svg
              viewBox="0 0 56 56"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-14 w-14 -rotate-90"
            >
              <circle
                cx="28"
                cy="28"
                r={radius}
                fill="none"
                stroke="rgba(217, 164, 56, 0.22)"
                strokeWidth="2"
              />
              <circle
                cx="28"
                cy="28"
                r={radius}
                fill="none"
                stroke="#F2CC74"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-[stroke-dashoffset] duration-150 ease-out"
              />
            </svg>

            {/* Center readout: % or Back-to-Top Arrow */}
            <span className="relative z-10 flex items-center justify-center">
              <AnimatePresence mode="wait" initial={false}>
                {showArrow ? (
                  <motion.span
                    key="arrow"
                    initial={{ opacity: 0, y: 4, scale: 0.85 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.85 }}
                    transition={{ duration: 0.15 }}
                    className="flex items-center justify-center text-white"
                  >
                    <ArrowUp className="h-5 w-5 stroke-[2.5]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="pct"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.14 }}
                    className="font-heading text-[12px] font-bold tabular-nums text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]"
                  >
                    {percent}%
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
