import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { useScrolled } from '@/hooks/useScrollHooks';
import { pageTransition } from '@/lib/animations';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const showBackToTop = useScrolled(450);

  return (
    <div className="relative min-h-screen flex flex-col bg-white text-ink-900">
      <Navbar />

      <motion.main
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className="relative z-10 flex-1"
      >
        {children}
      </motion.main>

      <Footer />

      {showBackToTop && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-alabaster-300 bg-obsidian-900 text-[#60A5FA] shadow-card-hover hover:bg-[#1D4ED8] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </div>
  );
}
