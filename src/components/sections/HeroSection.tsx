import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { smoothEase } from '@/lib/animations';

export function HeroSection() {
  const scrollToIntro = () => {
    const el = document.getElementById('intro');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-transparent pt-28 pb-24"
    >
      {/* No frosted blur box — crisp typography floating directly over the clear golden entrance walkthrough */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: smoothEase }}
            className="inline-flex items-center gap-3 rounded-full border border-[#F5C451]/55 bg-[#0B0907]/55 px-4 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#FCD34D] shadow-[0_0_8px_#F5C451]" />
            <span className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#FEF3C7]">
              SOFTWARE DEVELOPMENT &amp; DIGITAL SOLUTIONS STARTUP
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: smoothEase }}
            className="font-heading text-4xl sm:text-5xl xl:text-[4rem] font-bold tracking-tight leading-[1.15] drop-shadow-[0_4px_24px_rgba(0,0,0,0.88)]"
          >
            <span className="block text-white pb-1">Building Intelligent</span>
            <span className="block text-gradient-blue pb-2">Digital Solutions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: smoothEase }}
            className="max-w-xl text-sm sm:text-base lg:text-lg text-[#FFFDF7] leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.92)]"
          >
            We design, develop and deliver modern software, web and mobile solutions that help
            businesses grow in a digital world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: smoothEase }}
            className="flex flex-wrap items-center gap-4 pt-1"
          >
            <Button
              variant="primary"
              size="lg"
              to="/services"
              iconRight={<ArrowRight className="h-4 w-4" />}
            >
              Explore Our Services
            </Button>

            <Button variant="secondary" size="lg" to="/contact">
              Start a Project
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Bottom center Scroll Down */}
      <motion.button
        type="button"
        onClick={scrollToIntro}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        aria-label="Scroll down to company introduction"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-xs font-medium text-[#FEF3C7] hover:text-[#F5C451] transition-colors focus:outline-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
      >
        <span>Scroll Down</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
}
