import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { CTABanner } from '@/components/ui/CTABanner';
import { industriesData } from '@/data/industries';
import { industryIconMap } from '@/components/sections/IndustriesSection';
import { fadeUp } from '@/lib/animations';

const sectorTabs = [
  { id: 'All', label: 'All Sectors' },
  { id: 'Commerce & Finance', label: 'Commerce & Finance' },
  { id: 'Public & Essential', label: 'Public & Essential' },
  { id: 'Operations & Innovation', label: 'Operations & Innovation' },
];

export function IndustriesPage() {
  const [activeSector, setActiveSector] = useState('All');

  const filtered =
    activeSector === 'All'
      ? industriesData
      : industriesData.filter((ind) => ind.sectorGroup === activeSector);

  return (
    <>
      <SEO
        title="Industries"
        path="/industries"
        description="Industries served by Smart Intelligent Solution: Healthcare, Education, Finance, Retail, Logistics, Real Estate, Manufacturing, Hospitality, Government, and Startups."
      />

      <PageHero
        eyebrow="INDUSTRIES WE SERVE"
        title="Digital Solutions Built for"
        highlight="Your Domain"
        description="Every industry brings distinct user expectations and operational workflows. We tailor software, web platforms, and creative assets to fit."
        breadcrumbs={[{ label: 'Industries' }]}
      >
        <Tabs
          tabs={sectorTabs}
          activeTab={activeSector}
          onChange={setActiveSector}
          layoutId="industries-filter-tabs"
        />
      </PageHero>

      <section className="py-20 sm:py-24 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((ind) => {
              const Icon = industryIconMap[ind.iconName];
              return (
                <motion.div
                  key={ind.id}
                  layout
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                >
                  <GlassCard className="h-full p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D99B26]/15 border border-[#F5C451]/35 text-[#F5C451]">
                          <Icon className="h-6 w-6" />
                        </div>
                        <Badge variant="neutral">{ind.sectorGroup}</Badge>
                      </div>

                      <h2 className="font-heading text-xl font-semibold text-white">{ind.name}</h2>
                      <p className="mt-2 text-sm text-silver-300 leading-relaxed">{ind.summary}</p>
                    </div>

                    <ul className="mt-5 pt-4 border-t border-white/10 space-y-2">
                      {ind.solutions.map((sol) => (
                        <li key={sol} className="flex items-center gap-2 text-xs text-silver-200">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#F5C451] shrink-0" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <CTABanner
        title="Building software for a"
        highlight="specialized sector?"
        description="Tell us about your industry workflow and we will help shape a tailored digital solution."
        primaryLabel="Discuss Your Industry"
        primaryTo="/contact"
      />
    </>
  );
}
