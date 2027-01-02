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
import { Modal } from '@/components/ui/Modal';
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

interface ClientProject {
  name: string;
  category: string;
  image: string;
}

const clientProjects: ClientProject[] = [
  {
    name: 'Apoorvaa Furniture & Interior',
    category: 'Web Application',
    image: '/clients/apoorvaa.webp',
  },
  {
    name: 'ATOM India - Precision Instrumentation',
    category: 'Web & Industrial Application',
    image: '/clients/atom-india.webp',
  },
  {
    name: 'TecFind Project',
    category: 'Mobile & Web Application',
    image: '/clients/tecfind.webp',
  },
  {
    name: 'EVAARA',
    category: 'E-Commerce Web Application',
    image: '/clients/evaara.webp',
  },
  {
    name: 'OceanFresh',
    category: 'Seafood E-Commerce',
    image: '/clients/oceanfresh.webp',
  },
  {
    name: 'MSIR India - Precision Calibration',
    category: 'Industrial Calibration Web App',
    image: '/clients/msir-india.webp',
  },
  {
    name: 'Reva Calibration Laboratories',
    category: 'Industrial Calibration Web App',
    image: '/clients/reva-calibration.webp',
  },
  {
    name: 'Reva Phoenix Labs & Consultants',
    category: 'Consulting & Auditing Portal',
    image: '/clients/reva-phoenix.webp',
  },
];

export function IndustriesSection() {
  const [activeSector, setActiveSector] = useState<string>('All');
  const [previewClient, setPreviewClient] = useState<ClientProject | null>(null);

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

      {/* Smooth Infinite Horizontal Real Client Showcase Marquee (hover pauses, click previews) */}
      <div className="mt-14 pt-10 border-t border-[#EAEEFA]">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.22em] text-[#5436E8] mb-6">
          Clients &amp; Delivered Projects
        </p>
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="animate-marquee gap-5 pr-5">
            {[...clientProjects, ...clientProjects].map((client, idx) => (
              <button
                key={`${client.name}-${idx}`}
                type="button"
                onClick={() => setPreviewClient(client)}
                className="group flex w-[260px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#E2E7F5] bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#C4B5FD] hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4F6FD]">
                  <img
                    src={client.image}
                    alt={`${client.name} preview`}
                    width={480}
                    height={300}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5">
                  <p className="font-heading text-xs font-bold text-[#0B1033] truncate">
                    {client.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#5B6482] truncate">
                    {client.category}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Inline Client Preview Modal (zero page jump!) */}
      <Modal
        isOpen={Boolean(previewClient)}
        onClose={() => setPreviewClient(null)}
        title={previewClient?.name}
        maxWidthClass="max-w-2xl"
      >
        {previewClient && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl border border-[#DCE2F2] bg-[#F4F6FD]">
              <img
                src={previewClient.image}
                alt={`${previewClient.name} preview`}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <Badge variant="blue">{previewClient.category}</Badge>
              <span className="text-xs text-[#6A7390]">Client Showcase</span>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
