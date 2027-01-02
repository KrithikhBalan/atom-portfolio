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

interface ClientItem {
  mark: string;
  name: string;
  category: string;
}

// Privacy-safe client strip: names, clean monogram marks & categories only (no screenshots, URLs, phones, or emails).
const clientList: ClientItem[] = [
  { mark: 'AF', name: 'Apoorvaa Furniture & Interior', category: 'Web Application' },
  { mark: 'AI', name: 'ATOM India', category: 'Precision Instrumentation' },
  { mark: 'TF', name: 'TecFind', category: 'Mobile & Web Application' },
  { mark: 'EV', name: 'EVAARA', category: 'E-Commerce' },
  { mark: 'OF', name: 'OceanFresh', category: 'E-Commerce' },
  { mark: 'MI', name: 'MSIR India', category: 'Industrial Calibration' },
  { mark: 'RC', name: 'Reva Calibration Laboratories', category: 'Industrial Calibration' },
  { mark: 'RP', name: 'Reva Phoenix Labs & Consultants', category: 'Consulting & Auditing' },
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
      className="relative scroll-mt-20 bg-white pt-16 pb-12 sm:pt-20 sm:pb-14 border-b border-[#E4E4E7]"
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
                    ? 'bg-[#0A0A0C] text-white border-[#0A0A0C]'
                    : 'bg-[#F4F4F5] text-[#52525B] border-[#E4E4E7] hover:border-[#0A0A0C] hover:text-[#0A0A0C]'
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
                  <div className="flex h-10 w-10 mb-3 items-center justify-center rounded-xl bg-[#FFF4ED] border border-[#FDBA74] text-[#EA580C]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#0A0A0C]">{ind.name}</h3>
                  <p className="mt-1.5 text-xs text-[#52525B] leading-relaxed">{ind.summary}</p>
                </div>

                <ul className="mt-4 pt-3 border-t border-[#E4E4E7] space-y-1.5">
                  {ind.solutions.slice(0, 2).map((sol) => (
                    <li key={sol} className="flex items-start gap-1.5 text-[11px] text-[#27272A]">
                      <CheckCircle2 className="h-3 w-3 text-[#EA580C] shrink-0 mt-0.5" />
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

      {/* Privacy-Safe Monochrome Client Name & Monogram Marquee (no screenshots, URLs, or contact data) */}
      <div className="mt-14 pt-10 border-t border-[#DDD3C0]">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#C2410C] mb-6">
          Clients &amp; Organizations
        </p>
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="animate-marquee gap-4 pr-4">
            {[...clientList, ...clientList].map((client, idx) => (
              <div
                key={`${client.name}-${idx}`}
                className="flex shrink-0 items-center gap-3.5 rounded-2xl border border-[#DDD3C0] bg-[#FCF9F2] px-5 py-3.5 transition-colors duration-200 hover:border-[#EA580C] hover:bg-white group"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111110] font-heading text-xs font-bold tracking-wider text-[#FCF9F2] transition-colors group-hover:bg-[#EA580C]">
                  {client.mark}
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-sm font-bold text-[#0A0A0C] whitespace-nowrap">
                    {client.name}
                  </p>
                  <p className="text-[11px] text-[#71717A] whitespace-nowrap">
                    {client.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
