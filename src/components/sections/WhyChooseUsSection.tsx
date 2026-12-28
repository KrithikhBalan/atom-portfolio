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
    <section id="why-us" className="relative bg-white py-20 sm:py-28 border-b border-alabaster-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="WHY AUTUMN AI TECH"
          title="Built on Trust, Clarity &"
          highlight="Engineering Discipline"
          description="Our credibility is measured by the quality, readability, and long-term reliability of the software we deliver."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {valuePoints.map((point, idx) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                variants={fadeUp}
                className="rounded-2xl card-corporate p-6 sm:p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#8C6310]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-heading text-xs font-bold tracking-wider text-ink-400">
                    0{idx + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-ink-900">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed">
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
