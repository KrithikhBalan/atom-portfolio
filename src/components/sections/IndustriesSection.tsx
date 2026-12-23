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
    <section id="industries" className="relative py-28 sm:py-36 bg-[#090806]/10 border-y border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="INDUSTRIES WE SERVE"
            title="Digital Solutions Tailored Across"
            highlight="Key Sectors"
            description="We adapt software workflows, visual systems, and cloud architecture to the practical realities of each domain."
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
          className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5"
        >
          {industriesData.map((industry) => {
            const Icon = industryIconMap[industry.iconName];
            return (
              <motion.div key={industry.id} variants={fadeUp}>
                <Link
                  to="/industries"
                  className="group flex items-center gap-3 rounded-2xl border border-[#F5C451]/20 bg-[#0A0805]/74 px-4 py-4 shadow-glass hover:border-[#F5C451]/60 hover:bg-[#120E09]/68 transition-all"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D99B26]/15 border border-[#F5C451]/35 text-[#F5C451] group-hover:scale-105 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-heading text-xs sm:text-sm font-semibold text-white group-hover:text-[#FDE68A] transition-colors">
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
