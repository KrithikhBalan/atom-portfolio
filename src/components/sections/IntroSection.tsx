import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { scrollToSection } from '@/lib/scroll';
import { fadeUp, staggerContainer, defaultViewport } from '@/lib/animations';

const values = [
  {
    icon: Sparkles,
    bg: 'bg-[#F4F4F5]',
    border: 'border-[#E4E4E7]',
    iconColor: 'text-[#18181B]',
    title: 'Clarity Over Complexity',
    description:
      'Simple, intuitive digital tools backed by clean, maintainable engineering underneath.',
  },
  {
    icon: ShieldCheck,
    bg: 'bg-[#F4F4F5]',
    border: 'border-[#E4E4E7]',
    iconColor: 'text-[#18181B]',
    title: 'Honest Craftsmanship',
    description:
      'Realistic timelines, readable code, and genuine attention to detail without shortcuts.',
  },
  {
    icon: HeartHandshake,
    bg: 'bg-[#F4F4F5]',
    border: 'border-[#E4E4E7]',
    iconColor: 'text-[#27272A]',
    title: 'Collaborative Partnership',
    description:
      'Direct teamwork with founders and teams so every technical choice serves business goals.',
  },
  {
    icon: Layers,
    bg: 'bg-[#F4F4F5]',
    border: 'border-[#E4E4E7]',
    iconColor: 'text-[#18181B]',
    title: 'Continuous Evolution',
    description:
      'Modern frameworks, clean standards, and adaptable systems built to grow alongside you.',
  },
];

export function IntroSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 bg-[#FAFAFA] py-16 sm:py-20 border-y border-[#E4E4E7]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-3">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#C2410C]">
                ABOUT DOVA TECHNOLOGY
              </span>
              <span className="h-px w-8 bg-gradient-to-r from-[#EA580C] to-transparent" />
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold text-[#0A0A0C] leading-[1.15]">
              A Focused Technology Partner for{' '}
              <span className="text-gradient-blue">Modern Businesses</span>
            </h2>

            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              DOVA TECHNOLOGY was founded as an independent technology studio to bring websites,
              web applications, mobile builds, digital products, and company brochures together
              under one cohesive team.
            </p>

            <ul className="space-y-2.5 text-sm text-[#27272A] pt-1">
              {[
                'Direct collaboration with the engineers building your product',
                'Full source code ownership, clean documentation, and handover',
                'Responsive, security-conscious builds designed to scale cleanly',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                variant="primary"
                type="button"
                onClick={() => scrollToSection('services')}
                iconRight={<ArrowRight className="h-4 w-4" />}
              >
                Explore Services
              </Button>
              <Button
                variant="secondary"
                type="button"
                onClick={() => scrollToSection('contact')}
              >
                Talk to Us
              </Button>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  variants={fadeUp}
                  className={`rounded-2xl border ${v.bg} ${v.border} p-6 h-full transition-transform duration-200 hover:-translate-y-1`}
                >
                  <div
                    className={`mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-white border ${v.border} shadow-sm ${v.iconColor}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#0A0A0C]">{v.title}</h3>
                  <p className="mt-1.5 text-sm text-[#52525B] leading-relaxed">{v.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
