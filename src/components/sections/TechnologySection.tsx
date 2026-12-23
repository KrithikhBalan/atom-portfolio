import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tabs } from '@/components/ui/Tabs';
import { Marquee } from '@/components/ui/Marquee';
import { techCategories, marqueeTechnologies } from '@/data/technology';
import { fadeUp, defaultViewport } from '@/lib/animations';

export function TechnologySection() {
  const [activeCatId, setActiveCatId] = useState(techCategories[0].id);
  const activeCategory = techCategories.find((c) => c.id === activeCatId) || techCategories[0];

  return (
    <section id="technology" className="relative py-24 sm:py-28 bg-transparent overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-16 h-72 w-[620px] rounded-full bg-[#D99B26]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="TECHNOLOGY EXPERTISE"
          title="Modern Stack Built for"
          highlight="Performance & Scale"
          description="We select proven, maintainable technologies across frontend, backend, mobile, cloud, databases, AI automation, and UI/UX design."
        />

        {/* Category Tabs */}
        <div className="mt-10 flex justify-center">
          <Tabs
            tabs={techCategories.map((c) => ({ id: c.id, label: c.label }))}
            activeTab={activeCatId}
            onChange={setActiveCatId}
            layoutId="home-tech-tabs"
          />
        </div>

        {/* Active category panel */}
        <motion.div
          key={activeCategory.id}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-8 rounded-3xl border border-[#F5C451]/20 bg-[#0A0805]/80 p-6 sm:p-8 shadow-glass"
        >
          <p className="text-center text-sm text-silver-300 max-w-2xl mx-auto mb-7">
            {activeCategory.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeCategory.items.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 hover:border-[#F5C451]/50 transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D99B26]/15 border border-[#F5C451]/35 text-[#F5C451]">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-silver-400">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Infinite Auto-Scrolling Technology Marquee (pauses on hover) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-14"
        >
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-silver-400 mb-5">
            CORE TECHNOLOGIES WE ENGINEER WITH
          </p>
          <div className="rounded-3xl border border-[#F5C451]/20 bg-[#0A0805]/80 py-5 shadow-glass">
            <Marquee>
              {marqueeTechnologies.map((tech) => (
                <div
                  key={tech}
                  className="flex items-center gap-2.5 rounded-full border border-[#F5C451]/25 bg-[#0A0805]/70 px-5 py-2.5 shadow-sm hover:border-[#F5C451]/65 hover:bg-[#D99B26]/20 transition-colors"
                >
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#FDE68A] to-[#D99B26]" />
                  <span className="font-heading text-sm font-medium text-silver-100 whitespace-nowrap">
                    {tech}
                  </span>
                </div>
              ))}
            </Marquee>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
