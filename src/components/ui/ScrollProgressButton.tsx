import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/**
 * Clean single-circle scroll-progress "Back to top" button (matched to Navy & Electric Violet theme).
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.78, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.78, y: 10 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-40 flex items-center"
        >
          <AnimatePresence>
            {hovered && (
              <motion.span
                initial={{ opacity: 0, x: 8, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 8, scale: 0.95 }}
                transition={{ duration: 0.16 }}
                className="pointer-events-none mr-3 relative hidden sm:inline-flex items-center whitespace-nowrap rounded-lg bg-[#111110] px-3 py-1.5 text-xs font-semibold text-[#FCF9F2] border border-[#EA580C]/45 shadow-lg"
              >
                Back to top
                <span
                  aria-hidden="true"
                  className="absolute -right-1 top-1/2 -translate-y-1/2 h-2 w-2 rotate-45 bg-[#111110] border-r border-t border-[#EA580C]/45"
                />
              </motion.span>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={scrollToTop}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            aria-label={`Back to top (${percent}% scrolled)`}
            className="group relative flex h-12 w-12 items-center justify-center rounded-full shadow-[0_10px_28px_rgba(10,10,12,0.28)] transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2"
            style={{
              background: `conic-gradient(${
                showArrow ? '#C2410C' : '#EA580C'
              } ${percent * 3.6}deg, #111110 ${percent * 3.6}deg 360deg)`,
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {showArrow ? (
                <motion.span
                  key="arrow"
                  initial={{ opacity: 0, y: 4, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.85 }}
                  transition={{ duration: 0.14 }}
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
                  transition={{ duration: 0.12 }}
                  className="font-heading text-[11px] font-bold tabular-nums text-white"
                >
                  {percent}%
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
