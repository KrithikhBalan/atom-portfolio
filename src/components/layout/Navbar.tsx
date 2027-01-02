import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { siteConfig } from '@/config/site';
import { useScrolled } from '@/hooks/useScrollHooks';
import { scrollToSection } from '@/lib/scroll';

export function Navbar() {
  const scrolled = useScrolled(20);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');
  const lockRef = useRef<number>(0);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Smooth rAF scrollspy: moves the active underline accurately across Home -> Services -> About -> Industries -> Careers
  useEffect(() => {
    const ids = siteConfig.navLinks.map((l) => l.to.replace(/^#/, ''));
    let raf = 0;

    const measure = () => {
      raf = 0;
      if (Date.now() < lockRef.current) return;

      // At very top -> Home
      if (window.scrollY < 80) {
        setActiveId((prev) => (prev === 'hero' ? prev : 'hero'));
        return;
      }

      // Near page bottom -> keep last section highlighted (or Contact if user scrolled all the way down)
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (nearBottom) {
        const last = document.getElementById('contact') ? 'contact' : ids[ids.length - 1];
        setActiveId((prev) => (prev === last ? prev : last));
        return;
      }

      const probe = window.innerHeight * 0.32;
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

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleNavClick = (to: string) => {
    setMobileOpen(false);
    const id = to.replace(/^#/, '');
    setActiveId(id);
    // Lock scrollspy briefly so smooth scroll doesn't flicker through intermediate tabs
    lockRef.current = Date.now() + 700;
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white border-b border-[#E6EAF5] shadow-[0_4px_20px_rgba(11,16,51,0.06)] py-2.5'
          : 'bg-white border-b border-[#EEF1FA] py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNavClick('#hero')}
          aria-label="Scroll to top"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF] rounded-lg shrink-0"
        >
          <Logo tone="dark" />
        </button>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {siteConfig.navLinks.map((link) => {
            const id = link.to.replace(/^#/, '');
            const isActive = activeId === id;
            return (
              <button
                key={link.to}
                type="button"
                onClick={() => handleNavClick(link.to)}
                className={`relative px-3.5 py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF] ${
                  isActive ? 'text-[#0B1033] font-semibold' : 'text-[#4E5775] hover:text-[#6D4AFF]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute left-3.5 right-3.5 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-[#6D4AFF] to-[#2E6BE6]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('#contact')}
            className={`hidden sm:inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs sm:text-[13.5px] font-semibold text-white transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF] ${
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
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-white border-b border-[#E6EAF5] shadow-card-hover"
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
