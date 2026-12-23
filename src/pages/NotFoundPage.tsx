import { ArrowLeft, Home } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <section className="relative min-h-[82vh] flex flex-col items-center justify-center px-4 text-center pt-24 overflow-hidden">
      <SEO title="Page Not Found" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#D99B26]/20 blur-[120px]"
      />
      <p className="font-heading text-7xl sm:text-8xl font-extrabold text-gradient-blue">404</p>
      <h1 className="mt-3 font-heading text-2xl sm:text-3xl font-bold text-white">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm sm:text-base text-silver-300">
        The page you requested does not exist or may have been moved. Let’s take you back to Smart
        Intelligent Solution.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Button variant="white" to="/" iconLeft={<Home className="h-4 w-4" />}>
          Back to Home
        </Button>
        <Button variant="secondary" to="/services" iconLeft={<ArrowLeft className="h-4 w-4" />}>
          Explore Services
        </Button>
      </div>
    </section>
  );
}
