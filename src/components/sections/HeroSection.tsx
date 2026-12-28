import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { HeroWalkthroughBackdrop } from '@/components/layout/ScrollWalkthroughBackdrop';
import { smoothEase } from '@/lib/animations';

export function HeroSection() {
  const scrollToIntro = () => {
    const el = document.getElementById('intro');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden bg-obsidian-950 text-white pt-28 pb-24"
    >
      {/* Approved luxury walkthrough video plays exclusively inside the Hero */}
      <HeroWalkthroughBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: smoothEase }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#D9A438]/40 bg-obsidian-950/65 px-4 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#E6BF67]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7E3B0]">
              AUTUMN AI TECH · Software Engineering &amp; AI
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: smoothEase }}
            className="font-heading text-4xl sm:text-5xl xl:text-[4rem] font-bold tracking-tight leading-[1.12]"
          >
            <span className="block text-white pb-1">Building Reliable</span>
            <span className="block text-gradient-gold pb-2">Digital &amp; AI Solutions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: smoothEase }}
            className="max-w-xl text-base sm:text-lg text-[#E6E0D4] leading-relaxed"
          >
            We partner with growing businesses and enterprises to architect, design, and deliver
            dependable software, web platforms, mobile apps, and AI-assisted workflows.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: smoothEase }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Button
              variant="gold"
              size="lg"
              to="/services"
              iconRight={<ArrowRight className="h-4 w-4" />}
            >
              Explore Our Services
            </Button>

            <Button variant="heroOutline" size="lg" to="/contact">
              Schedule a Consultation
            </Button>
          </motion.div>

          {/* Truthful corporate trust anchors (zero fabricated stats) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 border-t border-white/15 text-xs sm:text-[13px] text-[#DED8CC]"
          >
            <span className="inline-flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#E6BF67]" />
              End-to-End Engineering
            </span>
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#E6BF67]" />
              AI-Ready Architecture
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#E6BF67]" />
              Transparent Agile Delivery
            </span>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <motion.button
        type="button"
        onClick={scrollToIntro}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        aria-label="Scroll down to company overview"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-xs font-medium text-white/80 hover:text-[#E6BF67] transition-colors focus:outline-none"
      >
        <span>Scroll to Explore</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
}
