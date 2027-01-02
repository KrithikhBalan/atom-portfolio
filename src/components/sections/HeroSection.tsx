import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Headphones,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { scrollToSection } from '@/lib/scroll';
import { smoothEase } from '@/lib/animations';

const pillars = [
  {
    icon: Rocket,
    bg: 'bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8]',
    shadow: 'shadow-[0_10px_24px_rgba(37,99,235,0.28)]',
    title: 'Scalable Solutions',
    desc: 'Built to grow with your business effortlessly.',
  },
  {
    icon: ShieldCheck,
    bg: 'bg-gradient-to-br from-[#7C5CFF] to-[#5436E8]',
    shadow: 'shadow-[0_10px_24px_rgba(109,74,255,0.28)]',
    title: 'High Performance',
    desc: 'Optimized for speed, security & reliability.',
  },
  {
    icon: Users,
    bg: 'bg-gradient-to-br from-[#FB923C] to-[#EA580C]',
    shadow: 'shadow-[0_10px_24px_rgba(249,115,22,0.28)]',
    title: 'User-Centric',
    desc: 'Designed for seamless and delightful experiences.',
  },
  {
    icon: Headphones,
    bg: 'bg-gradient-to-br from-[#2563EB] to-[#1E40AF]',
    shadow: 'shadow-[0_10px_24px_rgba(30,64,175,0.28)]',
    title: 'End-to-End Support',
    desc: 'From idea to deployment and beyond.',
  },
];

export function HeroSection() {
  const [tourOpen, setTourOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white pt-28 pb-12 sm:pt-32 sm:pb-14"
    >
      {/* Soft pastel corner glow matching the reference Dribbble aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[520px] w-[520px] rounded-full bg-[#EEF2FF] blur-3xl opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-32 h-[380px] w-[380px] rounded-full bg-[#F5F3FF] blur-3xl opacity-80"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left copy */}
          <div className="lg:col-span-6 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: smoothEase }}
              className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#5436E8]"
            >
              IDEAS &middot; INNOVATION &middot; IMPACT
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: smoothEase }}
            >
              <h1 className="font-heading text-4xl sm:text-5xl xl:text-[3.75rem] font-extrabold tracking-tight leading-[1.08] text-[#0B1033]">
                <span className="block">Transforming</span>
                <span className="block">Ideas Into</span>
                <span className="block text-gradient-blue">Digital</span>
                <span className="block text-gradient-blue">Excellence</span>
              </h1>
              {/* Signature subtle wave accent under headline */}
              <svg
                viewBox="0 0 120 14"
                fill="none"
                aria-hidden="true"
                className="mt-4 h-3 w-28 text-[#6D4AFF]/70"
              >
                <path
                  d="M2 8C12 2 22 14 32 8C42 2 52 14 62 8C72 2 82 14 92 8C102 2 112 14 118 8"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: smoothEase }}
              className="max-w-lg text-sm sm:text-base lg:text-[17px] text-[#4E5775] leading-relaxed"
            >
              At ATOM AI TECH, we craft scalable websites, web applications, mobile apps, and
              digital products that drive growth, engage users, and create real impact.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: smoothEase }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#0B1033] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(11,16,51,0.22)] hover:bg-[#5436E8] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF] focus-visible:ring-offset-2"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => setTourOpen(true)}
                className="group inline-flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0B1033] hover:text-[#5436E8] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#3B82F6] text-[#2563EB] bg-white shadow-sm group-hover:bg-[#EFF6FF] transition-colors">
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                </span>
                <span>Watch Office Tour</span>
              </button>
            </motion.div>
          </div>

          {/* Right 3D Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: smoothEase }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <img
              src="/illustrations/hero-3d.webp"
              alt="ATOM AI TECH digital product engineering illustration"
              className="w-full max-w-[590px] h-auto object-contain select-none"
              style={{ mixBlendMode: 'multiply' }}
            />

            {/* Floating circular badge matching reference */}
            <div className="hidden sm:flex flex-col items-center justify-center text-center absolute top-4 right-2 xl:right-4 h-28 w-28 rounded-full bg-white/95 border border-[#C4B5FD] shadow-[0_10px_28px_rgba(109,74,255,0.14)] p-3">
              <Sparkles className="h-4 w-4 text-[#6D4AFF] mb-1" />
              <span className="font-heading text-[10px] font-bold leading-tight text-[#0B1033]">
                We Build
                <br />
                Impactful
                <br />
                Solutions
              </span>
            </div>
          </motion.div>
        </div>

        {/* Floating 4-Pillar Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: smoothEase }}
          className="mt-10 sm:mt-12 rounded-3xl bg-white border border-[#E6EAF5] shadow-floating px-6 py-8 sm:px-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#EAEEFA]">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="flex flex-col items-center text-center px-4 sm:px-6 space-y-2.5"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full text-white ${p.bg} ${p.shadow}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="font-heading text-[15px] font-bold text-[#0B1033] pt-1">
                    {p.title}
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#5B6482] leading-relaxed max-w-[200px]">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Inline Office Tour Video Modal — preserves the walkthrough video with zero Hero lag! */}
      <Modal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
        title="ATOM AI TECH — Office Walkthrough"
        maxWidthClass="max-w-4xl"
      >
        <div className="overflow-hidden rounded-2xl bg-[#0B1033]">
          <video
            src="/hero-loop.mp4"
            poster="/hero-poster.webp"
            controls
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-auto aspect-video object-cover"
          />
        </div>
      </Modal>
    </section>
  );
}
