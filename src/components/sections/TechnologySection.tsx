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
    <section id="technology" className="relative bg-white py-20 sm:py-28 border-b border-alabaster-300 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="TECHNOLOGY EXPERTISE"
          title="Proven Technologies Built for"
          highlight="Reliability & Scale"
          description="We choose stable, widely supported stacks across frontend, backend, mobile, cloud, databases, AI automation, and design."
        />

        <div className="mt-10 flex justify-center">
          <Tabs
            tabs={techCategories.map((c) => ({ id: c.id, label: c.label }))}
            activeTab={activeCatId}
            onChange={setActiveCatId}
            layoutId="home-tech-tabs"
          />
        </div>

        <motion.div
          key={activeCategory.id}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-8 rounded-2xl card-corporate p-6 sm:p-8"
        >
          <p className="text-center text-sm text-ink-600 max-w-2xl mx-auto mb-7">
            {activeCategory.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeCategory.items.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3.5 rounded-xl border border-alabaster-300 bg-alabaster-50 px-4 py-3.5 hover:border-[#C7A04A] transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bronze-50 border border-bronze-200 text-[#8C6310]">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-ink-900">{item.name}</p>
                  <p className="text-xs text-ink-500">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12"
        >
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-400 mb-4">
            CORE ECOSYSTEM
          </p>
          <div className="rounded-2xl border border-alabaster-300 bg-alabaster-100 py-4">
            <Marquee>
              {marqueeTechnologies.map((tech) => (
                <div
                  key={tech}
                  className="flex items-center gap-2 rounded-full border border-alabaster-300 bg-[#FFFDF8] px-4 py-2 text-xs sm:text-sm font-medium text-ink-700"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B5841F]" />
                  <span className="font-heading whitespace-nowrap">{tech}</span>
                </div>
              ))}
            </Marquee>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
