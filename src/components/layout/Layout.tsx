import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgressButton } from '@/components/ui/ScrollProgressButton';
import { pageTransition } from '@/lib/animations';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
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

      <ScrollProgressButton />
    </div>
  );
}
