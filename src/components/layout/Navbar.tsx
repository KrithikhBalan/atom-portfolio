import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { siteConfig } from '@/config/site';
import { useScrolled } from '@/hooks/useScrollHooks';

export function Navbar() {
  const scrolled = useScrolled(20);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0805]/80 border-b border-[#F5C451]/20 shadow-[0_10px_35px_rgba(6,5,3,0.6)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-5 shrink-0">
          <Logo />
          <span aria-hidden="true" className="hidden xl:block h-7 w-px bg-white/15" />
        </div>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {siteConfig.navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative px-2.5 xl:px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] ${
                  isActive ? 'text-white' : 'text-silver-300 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-2.5 right-2.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FDE68A] to-[#D99B26] shadow-[0_0_10px_#F5C451]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#C88A1E] via-[#EAB308] to-[#F5D076] px-5 py-2.5 text-xs sm:text-[13px] font-semibold text-[#0B0907] shadow-[0_6px_24px_rgba(217,155,38,0.4)] hover:shadow-[0_8px_28px_rgba(245,208,118,0.5)] hover:brightness-105 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE68A]"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] p-2.5 text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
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
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#0A0805]/86 border-b border-[#F5C451]/20"
          >
            <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-4 py-6 space-y-1">
              {siteConfig.navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#D99B26]/20 text-white border border-[#F5C451]/40'
                        : 'text-silver-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-4">
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C88A1E] via-[#EAB308] to-[#F5D076] px-5 py-3 text-sm font-semibold text-[#0B0907] shadow-glow-sm"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
