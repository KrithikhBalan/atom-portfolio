import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgressButton } from '@/components/ui/ScrollProgressButton';

interface LayoutProps {
  children: ReactNode;
  onOpenService?: (slug: string) => void;
}

export function Layout({ children, onOpenService }: LayoutProps) {
  return (
    <div className="relative min-h-screen flex flex-col bg-white text-ink-900">
      <Navbar />

      <main className="relative z-10 flex-1">{children}</main>

      <Footer onOpenService={onOpenService} />

      <ScrollProgressButton />
    </div>
  );
}
