import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Cpu,
  Layers,
  PenTool,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { HeroWalkthroughBackdrop } from '@/components/layout/ScrollWalkthroughBackdrop';
import { smoothEase } from '@/lib/animations';

const heroCapabilities = [
  {
    id: 'software',
    label: 'Software & Web',
    icon: Code2,
    tag: 'CORE ENGINEERING',
    title: 'Custom Web Platforms & Business Software',
    summary:
      'Scalable full-stack applications, internal portals, and API architectures engineered for clarity, speed, and long-term maintainability.',
    highlights: ['React, TypeScript & Next.js', 'REST / GraphQL APIs & Databases', 'Cloud-ready deployment'],
    to: '/services/software-development',
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    icon: Cpu,
    tag: 'APPLIED INTELLIGENCE',
    title: 'Practical AI Workflows & Smart Automation',
    summary:
      'Thoughtful integrations that streamline repetitive operations, connect business tools, and surface actionable insights cleanly.',
    highlights: ['Workflow & process automation', 'AI-assisted interfaces & search', 'Human-in-the-loop reliability'],
    to: '/services/technology-solutions',
  },
  {
    id: 'design',
    label: 'UI/UX & Brand',
    icon: PenTool,
    tag: 'DESIGN SYSTEMS',
    title: 'Corporate UI/UX & Brand Experience',
    summary:
      'Interfaces crafted for immediate comprehension and executive polish—validated in interactive prototypes before engineering begins.',
    highlights: ['Wireframes & Figma prototypes', 'Design systems & accessibility', 'Responsive brand identity'],
    to: '/services/ui-ux-design',
  },
  {
    id: 'mobile',
    label: 'Mobile Apps',
    icon: Smartphone,
    tag: 'IOS & ANDROID',
    title: 'High-Performance Mobile Applications',
    summary:
      'Intuitive cross-platform mobile products built with Flutter and React Native for seamless customer and field-team experiences.',
    highlights: ['Unified iOS & Android delivery', 'Offline-friendly workflows', 'App Store & Play launch care'],
    to: '/services/mobile-application-development',
  },
] as const;

const pillars = [
  {
    num: '01',
    icon: Layers,
    title: 'End-to-End Delivery',
    desc: 'From discovery and Figma UX to production cloud launch.',
  },
  {
    num: '02',
    icon: Sparkles,
    title: 'AI-Ready Foundations',
    desc: 'Clean architecture designed to adopt automation naturally.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'Built for Trust',
    desc: 'Transparent milestones, clean code, and post-launch care.',
  },
] as const;

export function HeroSection() {
  const [activeId, setActiveId] = useState<string>(heroCapabilities[0].id);
  const activeCap = heroCapabilities.find((c) => c.id === activeId) ?? heroCapabilities[0];
  const ActiveIcon = activeCap.icon;

  const scrollToIntro = () => {
    const el = document.getElementById('intro');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative bg-white">
      <section
        id="hero"
        className="relative min-h-[88vh] lg:min-h-[92vh] flex items-center overflow-hidden bg-obsidian-950 text-white pt-28 pb-28 sm:pb-32"
      >
        {/* Zero-lag 12fps luxury ATOM AI TECH office walkthrough */}
        <HeroWalkthroughBackdrop />

        {/* Subtle architectural hairline frame accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D9A438]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D9A438]/40 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Commanding Corporate Positioning */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: smoothEase }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#D9A438]/45 bg-obsidian-950/75 px-4 py-1.5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#E6BF67]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7E3B0]">
                  ATOM AI TECH · Software Engineering &amp; AI
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: smoothEase }}
                className="font-heading text-4xl sm:text-5xl xl:text-[4.15rem] font-bold tracking-tight leading-[1.09]"
              >
                <span className="block text-white pb-1">We Engineer Intelligent</span>
                <span className="block text-gradient-gold pb-2">Digital Solutions</span>
                <span className="block text-white/90 text-2xl sm:text-3xl xl:text-[2.15rem] font-medium mt-1">
                  Built for Corporate Clarity &amp; Scale.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: smoothEase }}
                className="max-w-xl text-sm sm:text-base lg:text-[17px] text-[#E6E0D4] leading-relaxed"
              >
                From custom software and enterprise web platforms to UI/UX design systems and
                practical AI automation—we turn complex ideas into dependable digital products.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: smoothEase }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Button
                  variant="gold"
                  size="lg"
                  to="/contact"
                  iconRight={<ArrowRight className="h-4 w-4" />}
                >
                  Schedule a Consultation
                </Button>

                <Button variant="heroOutline" size="lg" to="/services">
                  Explore All Services
                </Button>
              </motion.div>

              {/* Quick discipline navigation tags */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.3 }}
                className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-xs text-[#CFC9BC]"
              >
                {['Web Platforms', 'Mobile Apps', 'UI/UX Design', 'AI Automation', 'Cloud & APIs'].map(
                  (tag, idx) => (
                    <span key={tag} className="inline-flex items-center gap-2">
                      {idx > 0 && <span className="h-1 w-1 rounded-full bg-[#D9A438]/70" />}
                      <span>{tag}</span>
                    </span>
                  )
                )}
              </motion.div>
            </div>

            {/* Right Column: Interactive Executive Capability Console (zero lag, no heavy blur) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: smoothEase }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl border border-white/15 bg-obsidian-950/88 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden">
                {/* Top slim gold accent rule */}
                <div className="h-[2px] w-full bg-gradient-to-r from-[#D9A438] via-[#F0C665] to-transparent" />

                {/* Interactive discipline switcher tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 border-b border-white/10">
                  {heroCapabilities.map((cap) => {
                    const Icon = cap.icon;
                    const isActive = cap.id === activeId;
                    return (
                      <button
                        key={cap.id}
                        type="button"
                        onClick={() => setActiveId(cap.id)}
                        className={`flex items-center gap-2 px-4 py-3 text-left text-xs font-medium border-b border-r border-white/[0.06] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9A438] ${
                          isActive
                            ? 'bg-[#D9A438]/15 text-[#F7E3B0]'
                            : 'text-[#B9B2A5] hover:bg-white/[0.04] hover:text-white'
                        }`}
                      >
                        <Icon className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-[#E6BF67]' : 'text-[#8F897D]'}`} />
                        <span className="truncate">{cap.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated active discipline brief */}
                <div className="p-6 sm:p-7 min-h-[260px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCap.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6BF67]">
                          {activeCap.tag}
                        </span>
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D9A438]/35 bg-[#D9A438]/10 text-[#E6BF67]">
                          <ActiveIcon className="h-4 w-4" />
                        </div>
                      </div>

                      <h2 className="font-heading text-xl font-semibold text-white leading-snug">
                        {activeCap.title}
                      </h2>

                      <p className="text-xs sm:text-sm text-[#CFC9BC] leading-relaxed">
                        {activeCap.summary}
                      </p>

                      <ul className="space-y-1.5 pt-1">
                        {activeCap.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-xs text-[#E8E2D6]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#D9A438]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <Link
                      to={activeCap.to}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0C665] hover:text-white transition-colors"
                    >
                      <span>View capability details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={scrollToIntro}
                      aria-label="Scroll down to overview"
                      className="inline-flex items-center gap-1 text-[11px] text-[#B5AEA2] hover:text-white transition-colors"
                    >
                      <span>Scroll</span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Architectural Overlapping Trust Strip bridging Dark Hero → Crisp White Corporate Body */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: smoothEase }}
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-alabaster-300 rounded-2xl border border-alabaster-300 bg-white shadow-[0_14px_42px_rgba(20,19,17,0.09)] overflow-hidden"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.num} className="flex items-start gap-4 p-6 sm:p-7">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#8C6310]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-[10px] font-bold tracking-wider text-[#8C6310]">
                      {pillar.num}
                    </span>
                    <h3 className="font-heading text-sm font-semibold text-ink-900">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs sm:text-[13px] text-ink-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
