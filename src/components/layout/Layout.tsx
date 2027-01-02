import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgressButton } from '@/components/ui/ScrollProgressButton';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="relative min-h-screen flex flex-col bg-white text-ink-900">
      <Navbar />

      <main className="relative z-10 flex-1">
        {children}
      </main>

      <Footer />

      <ScrollProgressButton />
    </div>
  );
}
