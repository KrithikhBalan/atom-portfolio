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

const clientSlots = [
  'Client Partner 01',
  'Client Partner 02',
  'Client Partner 03',
  'Client Partner 04',
  'Client Partner 05',
  'Client Partner 06',
  'Client Partner 07',
  'Client Partner 08',
];

export function IndustriesSection() {
  const [activeSector, setActiveSector] = useState<string>('All');
  const filtered =
    activeSector === 'All'
      ? industriesData
      : industriesData.filter((ind) => ind.sectorGroup === activeSector);

  return (
    <section
      id="industries"
      className="relative scroll-mt-20 bg-white pt-16 pb-12 sm:pt-20 sm:pb-14 border-b border-[#E6EAF5]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="INDUSTRIES WE SERVE"
            title="Solutions Tailored Across"
            highlight="Key Sectors"
            description="Practical websites, web apps, mobile apps, and brochures crafted for real industry needs."
          />

          <div className="flex flex-wrap gap-2">
            {sectorTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveSector(tab)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                  activeSector === tab
                    ? 'bg-[#0B1033] text-white border-[#0B1033]'
                    : 'bg-[#F4F6FD] text-[#4E5775] border-[#DCE2F2] hover:border-[#6D4AFF] hover:text-[#0B1033]'
                }`}
              >
                {tab === 'All' ? 'All Sectors (10)' : tab}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={activeSector}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
        >
          {filtered.map((ind) => {
            const Icon = industryIconMap[ind.iconName];
            return (
              <motion.div
                key={ind.id}
                variants={fadeUp}
                className="flex flex-col justify-between rounded-2xl card-corporate card-corporate-hover p-5 h-full"
              >
                <div>
                  <div className="flex h-10 w-10 mb-3 items-center justify-center rounded-xl bg-[#F3F0FF] border border-[#DDD6FE] text-[#6D4AFF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#0B1033]">{ind.name}</h3>
                  <p className="mt-1.5 text-xs text-[#4E5775] leading-relaxed">{ind.summary}</p>
                </div>

                <ul className="mt-4 pt-3 border-t border-[#EAEEFA] space-y-1.5">
                  {ind.solutions.slice(0, 2).map((sol) => (
                    <li key={sol} className="flex items-start gap-1.5 text-[11px] text-[#2C3454]">
                      <CheckCircle2 className="h-3 w-3 text-[#2E6BE6] shrink-0 mt-0.5" />
                      <span>{sol}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3">
                  <Badge variant="neutral" className="text-[10px]">
                    {ind.sectorGroup}
                  </Badge>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Smooth Infinite Horizontal Client Placeholder Marquee */}
      <div className="mt-14 pt-8 border-t border-[#EAEEFA]">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#6A7390] mb-5">
          Clients &amp; Partners &middot; Placeholder Logos (To Be Updated)
        </p>
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="animate-marquee gap-5 pr-5">
            {[...clientSlots, ...clientSlots].map((label, idx) => (
              <div
                key={`${label}-${idx}`}
                className="flex shrink-0 items-center gap-3 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFF] px-6 py-3.5 text-xs font-semibold text-[#4E5775]"
              >
                <span className="h-7 w-7 rounded-lg bg-[#E7E0FF] text-[#5436E8] flex items-center justify-center font-heading text-[11px] font-bold">
                  {(idx % clientSlots.length) + 1}
                </span>
                <span className="whitespace-nowrap tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
