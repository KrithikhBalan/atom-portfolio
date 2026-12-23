import { motion } from 'framer-motion';
import {
  Cpu,
  LayoutGrid,
  LifeBuoy,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { fadeUp, staggerContainer, defaultViewport } from '@/lib/animations';

const valuePoints = [
  {
    icon: Cpu,
    title: 'Modern Technology Stack',
    description:
      'We build with TypeScript, React, Next.js, Flutter, Node.js, Python, and cloud-native tools that stay maintainable long after launch.',
  },
  {
    icon: LayoutGrid,
    title: 'UI/UX-First Approach',
    description:
      'Every product starts with clear user flows, legible typography, accessible interfaces, and interactive Figma validation before code scales.',
  },
  {
    icon: ShieldCheck,
    title: 'Scalable & Secure Architecture',
    description:
      'Clean separation of concerns, strict input validation, and structured data modeling keep your software dependable as usage grows.',
  },
  {
    icon: MessageSquare,
    title: 'Transparent Communication',
    description:
      'Direct collaboration with the builders working on your product—clear milestones, honest timelines, and zero jargon.',
  },
  {
    icon: RefreshCw,
    title: 'Agile Iterative Delivery',
    description:
      'Focused sprint releases allow you to test working software early, gather real feedback, and refine priorities without friction.',
  },
  {
    icon: LifeBuoy,
    title: 'Dedicated Post-Launch Support',
    description:
      'Launch is the starting line. We provide documentation, monitoring, refinements, and ongoing engineering support as your needs evolve.',
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="relative py-28 sm:py-36 bg-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="WHY CHOOSE US"
          title="Built on Craft, Clarity &"
          highlight="Engineering Discipline"
          description="As an agile software startup, our commitment is measured by the quality, reliability, and thoughtfulness of what we ship."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 rounded-3xl border border-[#F5C451]/22 bg-[#0A0805]/74 p-6 sm:p-10 shadow-glass"
        >
          {valuePoints.map((point, idx) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                variants={fadeUp}
                className="flex items-start gap-4 border-b border-white/10 pb-6 last:border-b-0 md:[&:nth-last-child(2)]:border-b-0"
              >
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F5C451]/22 to-[#D99B26]/12 border border-[#F5C451]/40 text-[#FDE68A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-heading text-[11px] font-bold text-[#F5C451]/70">
                    0{idx + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-silver-200 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
