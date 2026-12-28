import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { industriesData, type IndustryItem } from '@/data/industries';
import { fadeUp, staggerContainer, defaultViewport } from '@/lib/animations';

export const industryIconMap: Record<IndustryItem['iconName'], LucideIcon> = {
  HeartPulse,
  GraduationCap,
  Landmark,
  ShoppingBag,
  Truck,
  Building2,
  Factory,
  Hotel,
  ShieldCheck,
  Rocket,
};

export function IndustriesSection() {
  return (
    <section id="industries" className="relative bg-alabaster-100 py-20 sm:py-28 border-b border-alabaster-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="INDUSTRIES WE SERVE"
            title="Solutions Tailored Across"
            highlight="Key Sectors"
            description="We adapt software workflows, visual systems, and cloud architecture to the practical realities of each industry."
          />
          <Button variant="secondary" to="/industries" iconRight={<ArrowRight className="h-4 w-4" />}>
            Explore Sectors
          </Button>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {industriesData.map((industry) => {
            const Icon = industryIconMap[industry.iconName];
            return (
              <motion.div key={industry.id} variants={fadeUp}>
                <Link
                  to="/industries"
                  className="group flex items-center gap-3 rounded-xl card-corporate card-corporate-hover px-4 py-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bronze-50 border border-bronze-200 text-[#1D4ED8] group-hover:bg-obsidian-900 group-hover:text-[#60A5FA] group-hover:border-obsidian-900 transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-heading text-xs sm:text-sm font-semibold text-ink-900 group-hover:text-[#1D4ED8] transition-colors">
                    {industry.name}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
