import { motion } from 'framer-motion';
import { smoothEase } from '@/lib/animations';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white pt-28 pb-12 sm:pt-32 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: smoothEase }}
              className="inline-flex items-center gap-2 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#3F3F46]"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Taking new projects &middot; Careers open</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: smoothEase }}
              className="font-heading text-4xl sm:text-5xl xl:text-[3.7rem] font-extrabold tracking-tight leading-[1.08] text-[#0A0A0C]"
            >
              <span className="block">Transforming</span>
              <span className="block">Ideas Into</span>
              <span className="block text-gradient-blue">Digital Excellence</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: smoothEase }}
              className="max-w-lg text-sm sm:text-base lg:text-[17px] text-[#52525B] leading-relaxed"
            >
              DOVA TECHNOLOGY builds fast, reliable websites, web applications, mobile apps, and
              digital products tailored to move your business forward.
            </motion.p>
          </div>

          {/* Right Transparent Floating 3D Illustration (Zero box/border) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: smoothEase }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <motion.img
              src="/illustrations/hero-3d.webp?v=4"
              alt="DOVA TECHNOLOGY product engineering illustration"
              width={820}
              height={820}
              decoding="async"
              fetchPriority="high"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full max-w-[520px] h-auto object-contain select-none"
              style={{ mixBlendMode: 'multiply' }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
