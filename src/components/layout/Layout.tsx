import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollWalkthroughBackdrop } from './ScrollWalkthroughBackdrop';
import { useScrolled } from '@/hooks/useScrollHooks';
import { pageTransition } from '@/lib/animations';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const showBackToTop = useScrolled(450);

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-white">
      {/* Global 60/120Hz scroll-scrubbed architectural walkthrough canvas */}
      <ScrollWalkthroughBackdrop />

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

      <div className="relative z-10">
        <Footer />
      </div>

      {/* Floating Back to Top button */}
      {showBackToTop && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5C451]/55 bg-[#0A0805]/75 text-[#FCD34D] shadow-glow-sm hover:bg-[#D99B26] hover:text-[#0B0907] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE68A]"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </div>
  );
}
