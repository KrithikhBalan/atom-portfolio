import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { siteConfig } from '@/config/site';
import { useScrolled } from '@/hooks/useScrollHooks';
import { scrollToSection } from '@/lib/scroll';

export function Navbar() {
  const scrolled = useScrolled(36);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Lightweight scrollspy to highlight the active section automatically
  useEffect(() => {
    const ids = [...siteConfig.navLinks.map((l) => l.to.replace(/^#/, '')), 'contact'];

    const updateActive = () => {
      const marker = window.scrollY + 140;
      let current = 'hero';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  const handleNavClick = (to: string) => {
    setMobileOpen(false);
    const id = to.replace(/^#/, '');
    setActiveId(id);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[#FAF6EE] border-b border-alabaster-300 shadow-[0_2px_14px_rgba(28,24,18,0.08)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('#hero')}
            aria-label="Scroll to top"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B5841F] rounded-lg"
          >
            <Logo tone={scrolled ? 'dark' : 'light'} />
          </button>
          <span
            aria-hidden="true"
            className={`hidden xl:block h-6 w-px ${
              scrolled ? 'bg-alabaster-300' : 'bg-white/20'
            }`}
          />
        </div>

        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
        >
          {siteConfig.navLinks.map((link) => {
            const id = link.to.replace(/^#/, '');
            const isActive = activeId === id;
            return (
              <button
                key={link.to}
                type="button"
                onClick={() => handleNavClick(link.to)}
                className={`relative px-2.5 xl:px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B5841F] ${
                  scrolled
                    ? isActive
                      ? 'text-ink-950 font-semibold'
                      : 'text-ink-600 hover:text-ink-950'
                    : isActive
                      ? 'text-white font-semibold'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute left-2.5 right-2.5 -bottom-0.5 h-[2px] rounded-full ${
                      scrolled ? 'bg-[#8C6310]' : 'bg-[#E6BF67]'
                    }`}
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
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs sm:text-[13px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B5841F] ${
              scrolled
                ? 'bg-obsidian-900 text-white hover:bg-[#8C6310]'
                : 'bg-[#D9A438] text-obsidian-950 hover:bg-[#F0C665]'
            }`}
          >
            <span>Contact Us</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex lg:hidden items-center justify-center rounded-xl border p-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B5841F] ${
              scrolled
                ? 'border-alabaster-300 bg-alabaster-100 text-ink-900 hover:bg-alabaster-200'
                : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
            }`}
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
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-white border-b border-alabaster-300 shadow-card-hover"
          >
            <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-4 py-6 space-y-1">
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
                        ? 'bg-bronze-50 text-[#8C6310] border border-bronze-200 font-semibold'
                        : 'text-ink-700 hover:bg-alabaster-100 hover:text-ink-950'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => handleNavClick('#contact')}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-obsidian-900 px-5 py-3 text-sm font-semibold text-white hover:bg-[#8C6310] transition-colors"
                >
                  <span>Contact Us</span>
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
