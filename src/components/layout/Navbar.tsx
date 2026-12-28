import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { siteConfig } from '@/config/site';
import { useScrolled } from '@/hooks/useScrollHooks';

export function Navbar() {
  const scrolled = useScrolled(24);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  // Home Hero is now bright daylight white; inner pages have a dark Navy PageHero header
  const useLightNav = isHome || scrolled;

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
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white border-b border-alabaster-300 shadow-[0_1px_12px_rgba(15,23,42,0.06)] py-3'
          : isHome
            ? 'bg-white/95 border-b border-alabaster-300/70 py-3.5'
            : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-5 shrink-0">
          <Logo tone={useLightNav ? 'dark' : 'light'} />
          <span
            aria-hidden="true"
            className={`hidden xl:block h-6 w-px ${
              useLightNav ? 'bg-alabaster-300' : 'bg-white/20'
            }`}
          />
        </div>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
          {siteConfig.navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative px-2.5 xl:px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                  useLightNav
                    ? isActive
                      ? 'text-[#0F172A] font-semibold'
                      : 'text-[#475569] hover:text-[#0F172A]'
                    : isActive
                      ? 'text-white font-semibold'
                      : 'text-white/80 hover:text-white'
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
                      className={`absolute left-2.5 right-2.5 -bottom-0.5 h-[2px] rounded-full ${
                        useLightNav ? 'bg-[#1D4ED8]' : 'bg-[#60A5FA]'
                      }`}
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
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs sm:text-[13px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
              useLightNav
                ? 'bg-[#0F172A] text-white hover:bg-[#1D4ED8]'
                : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
            }`}
          >
            <span>Contact Us</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex lg:hidden items-center justify-center rounded-xl border p-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
              useLightNav
                ? 'border-alabaster-300 bg-alabaster-100 text-[#0F172A] hover:bg-alabaster-200'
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
              {siteConfig.navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] font-semibold'
                        : 'text-[#334155] hover:bg-alabaster-100 hover:text-[#0F172A]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-4">
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] transition-colors"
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
