import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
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
import { Badge } from '@/components/ui/Badge';
import { industriesData, type IndustryItem } from '@/data/industries';
import { fadeUp, staggerContainer } from '@/lib/animations';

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

const sectorTabs = [
  'All',
  'Commerce & Finance',
  'Public & Essential',
  'Operations & Innovation',
] as const;

export function IndustriesSection() {
  const [activeSector, setActiveSector] = useState<string>('All');

  const filtered =
    activeSector === 'All'
      ? industriesData
      : industriesData.filter((ind) => ind.sectorGroup === activeSector);

  return (
    <section
      id="industries"
      className="relative scroll-mt-20 bg-white py-16 sm:py-20 border-b border-alabaster-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="INDUSTRIES WE SERVE"
            title="Solutions Tailored Across"
            highlight="Key Sectors"
            description="Practical software workflows, responsive websites, mobile apps, and brochures crafted for real industry needs."
          />

          <div className="flex flex-wrap gap-2">
            {sectorTabs.map((tab) => {
              const active = activeSector === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveSector(tab)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-obsidian-900 text-white border-obsidian-900'
                      : 'bg-alabaster-50 text-ink-600 border-alabaster-300 hover:border-[#B5841F] hover:text-ink-950'
                  }`}
                >
                  {tab === 'All' ? 'All Sectors (10)' : tab}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={activeSector}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
        >
          {filtered.map((industry) => {
            const Icon = industryIconMap[industry.iconName];
            return (
              <motion.div
                key={industry.id}
                variants={fadeUp}
                className="flex flex-col justify-between rounded-2xl card-corporate card-corporate-hover p-5 h-full"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#8C6310]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="font-heading text-base font-semibold text-ink-900">
                    {industry.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-ink-600 leading-relaxed">
                    {industry.summary}
                  </p>
                </div>

                <ul className="mt-4 pt-3 border-t border-alabaster-200 space-y-1.5">
                  {industry.solutions.slice(0, 2).map((sol) => (
                    <li key={sol} className="flex items-start gap-1.5 text-[11px] text-ink-700">
                      <CheckCircle2 className="h-3 w-3 text-[#8C6310] shrink-0 mt-0.5" />
                      <span>{sol}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 pt-1">
                  <Badge variant="neutral" className="text-[10px]">
                    {industry.sectorGroup}
                  </Badge>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
