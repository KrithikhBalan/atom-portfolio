import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { siteConfig } from '@/config/site';
import { useScrolled } from '@/hooks/useScrollHooks';
import { scrollToSection } from '@/lib/scroll';

export function Navbar() {
  const scrolled = useScrolled(16);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');

  const navRef = useRef<HTMLElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const barRef = useRef<HTMLSpanElement | null>(null);
  const rectsRef = useRef<Record<string, { left: number; width: number }>>({});
  const activeRef = useRef<string>('hero');
  const lockRef = useRef<number>(0);

  // Measure each nav link's exact horizontal position relative to <nav> (zero layout thrash on scroll)
  const measureNav = useCallback(() => {
    const nav = navRef.current;
    if (!nav) return;
    const navRect = nav.getBoundingClientRect();
    const map: Record<string, { left: number; width: number }> = {};
    for (const link of siteConfig.navLinks) {
      const id = link.to.replace(/^#/, '');
      const el = btnRefs.current[id];
      if (el) {
        const r = el.getBoundingClientRect();
        // Match inner horizontal padding (px-3.5 = 14px)
        map[id] = { left: r.left - navRect.left + 14, width: Math.max(0, r.width - 28) };
      }
    }
    rectsRef.current = map;
  }, []);

  // Move the single GPU-composited underline bar directly (NO Framer Motion layoutId lag/spring!)
  const positionBar = useCallback((id: string) => {
    const bar = barRef.current;
    if (!bar) return;
    const rect = rectsRef.current[id];
    if (!rect) {
      bar.style.opacity = '0';
      return;
    }
    bar.style.opacity = '1';
    bar.style.transform = `translate3d(${rect.left}px, 0, 0) scaleX(${rect.width})`;
  }, []);

  const setActive = useCallback(
    (next: string) => {
      if (activeRef.current === next) return;
      activeRef.current = next;
      positionBar(next);
      setActiveId(next);
    },
    [positionBar]
  );

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Initial measure + keep cached rects fresh on resize / font load
  useEffect(() => {
    const sync = () => {
      measureNav();
      positionBar(activeRef.current);
    };
    sync();
    document.fonts?.ready.then(sync).catch(() => {});
    const ro = new ResizeObserver(sync);
    if (navRef.current) ro.observe(navRef.current);
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', sync);
    };
  }, [measureNav, positionBar]);

  // Ultra-responsive GPU-synced scrollspy (zero delay, zero jitter)
  useEffect(() => {
    const ids = siteConfig.navLinks.map((l) => l.to.replace(/^#/, ''));
    let raf = 0;

    const update = () => {
      raf = 0;
      if (Date.now() < lockRef.current) return;

      const y = window.scrollY;
      if (y < 60) {
        setActive('hero');
        return;
      }

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (nearBottom && document.getElementById('contact')) {
        setActive('contact');
        return;
      }

      // Probe just below the fixed header (110px) so underline updates the moment a section enters
      const probe = 110;
      let current = 'hero';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) {
          current = id;
        }
      }
      const contactEl = document.getElementById('contact');
      if (contactEl && contactEl.getBoundingClientRect().top <= probe) {
        current = 'contact';
      }

      setActive(current);
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [setActive]);

  const handleNavClick = (to: string) => {
    setMobileOpen(false);
    const id = to.replace(/^#/, '');
    measureNav();
    setActive(id);
    lockRef.current = Date.now() + 650;
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 h-[68px] flex items-center bg-white border-b transition-[box-shadow,border-color] duration-150 ${
        scrolled
          ? 'border-[#E2E7F5] shadow-[0_4px_18px_rgba(11,16,51,0.06)]'
          : 'border-[#EEF1FA] shadow-none'
      }`}
    >
      <div className="mx-auto w-full flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNavClick('#hero')}
          aria-label="Scroll to top"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF] rounded-lg shrink-0"
        >
          <Logo tone="dark" />
        </button>

        {/* Desktop nav: constant font weight (zero horizontal jitter) + single GPU underline */}
        <nav
          ref={navRef}
          aria-label="Main navigation"
          className="relative hidden lg:flex items-center gap-1 xl:gap-2"
        >
          {siteConfig.navLinks.map((link) => {
            const id = link.to.replace(/^#/, '');
            const isActive = activeId === id;
            return (
              <button
                key={link.to}
                ref={(el) => {
                  btnRefs.current[id] = el;
                }}
                type="button"
                onClick={() => handleNavClick(link.to)}
                className={`px-3.5 py-2 text-[13.5px] font-medium whitespace-nowrap rounded-lg transition-colors duration-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF] ${
                  isActive ? 'text-[#0B1033]' : 'text-[#5B6482] hover:text-[#0B1033]'
                }`}
              >
                {link.label}
              </button>
            );
          })}

          {/* Single GPU-composited sliding underline (origin-left, 1px wide scaled via scaleX) */}
          <span
            ref={barRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 bottom-0 h-[2.5px] w-px origin-left rounded-full bg-gradient-to-r from-[#6D4AFF] to-[#2E6BE6] will-change-transform"
            style={{
              opacity: 0,
              transform: 'translate3d(0, 0, 0) scaleX(0)',
              transition: 'transform 140ms cubic-bezier(0.2, 0, 0, 1), opacity 100ms ease',
            }}
          />
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('#contact')}
            className={`hidden sm:inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-[13.5px] font-semibold text-white transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF] ${
              activeId === 'contact'
                ? 'bg-[#0B1033] shadow-card'
                : 'bg-gradient-to-r from-[#6D4AFF] to-[#5436E8] shadow-[0_6px_18px_rgba(109,74,255,0.28)] hover:from-[#5436E8] hover:to-[#4226C7]'
            }`}
          >
            <span>Start a Project</span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
              <ArrowRight className="h-3 w-3" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#DCE2F2] bg-[#F4F6FD] p-2.5 text-[#0B1033] hover:bg-[#EAEEFA] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden absolute top-full inset-x-0 overflow-hidden bg-white border-b border-[#E6EAF5] shadow-card-hover"
          >
            <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-4 py-5 space-y-1">
              {siteConfig.navLinks.map((link) => {
                const id = link.to.replace(/^#/, '');
                const isActive = activeId === id;
                return (
                  <button
                    key={link.to}
                    type="button"
                    onClick={() => handleNavClick(link.to)}
                    className={`block w-full text-left rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F3F0FF] text-[#5436E8] border border-[#DDD6FE] font-semibold'
                        : 'text-[#4E5775] hover:bg-[#F4F6FD] hover:text-[#0B1033]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => handleNavClick('#contact')}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6D4AFF] to-[#5436E8] px-5 py-3 text-sm font-semibold text-white hover:from-[#5436E8] hover:to-[#4226C7] transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
