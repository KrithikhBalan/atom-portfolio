import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Lock, ShieldCheck, Workflow } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { Tabs } from '@/components/ui/Tabs';
import { Marquee } from '@/components/ui/Marquee';
import { CTABanner } from '@/components/ui/CTABanner';
import { techCategories, marqueeTechnologies } from '@/data/technology';
import { fadeUp, staggerContainer, defaultViewport } from '@/lib/animations';

const engineeringPractices = [
  {
    icon: Code2,
    title: 'Type-Safe & Modular Codebases',
    description:
      'Strict TypeScript, modular component boundaries, and automated linting reduce defects and keep projects easy to extend.',
  },
  {
    icon: Workflow,
    title: 'CI/CD & Reproducible Builds',
    description:
      'Automated build checks, environment isolation with Docker, and predictable deployment pipelines from staging to production.',
  },
  {
    icon: Lock,
    title: 'Security & Data Hygiene',
    description:
      'Input validation with schema checks, parameterized database queries, HTTPS enforcement, and least-privilege secret management.',
  },
  {
    icon: ShieldCheck,
    title: 'Accessibility & Performance QA',
    description:
      'Semantic HTML, keyboard navigation, WCAG-conscious contrast, and responsive testing across mobile and desktop viewports.',
  },
];

export function TechnologyPage() {
  const [activeTab, setActiveTab] = useState(techCategories[0].id);
  const current = techCategories.find((c) => c.id === activeTab) || techCategories[0];

  return (
    <>
      <SEO
        title="Technology"
        path="/technology"
        description="Explore Smart Intelligent Solution's modern technology stack, engineering principles, cloud architecture, and security practices."
      />

      <PageHero
        eyebrow="TECHNOLOGY EXPERTISE"
        title="Pragmatic Engineering &"
        highlight="Modern Architecture"
        description="We choose well-supported, high-performance technologies suited to each product—avoiding hype while keeping systems fast, secure, and adaptable."
        breadcrumbs={[{ label: 'Technology' }]}
      />

      {/* Stack Explorer */}
      <section className="py-20 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="OUR STACK"
            title="Core Capabilities Across"
            highlight="Every Layer"
          />

          <div className="mt-10 flex justify-center">
            <Tabs
              tabs={techCategories.map((c) => ({ id: c.id, label: c.label }))}
              activeTab={activeTab}
              onChange={setActiveTab}
              layoutId="tech-page-tabs"
            />
          </div>

          <motion.div
            key={current.id}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 rounded-3xl border border-[#F5C451]/22 bg-[#0A0805]/74 p-6 sm:p-8 shadow-glass"
          >
            <p className="text-center text-sm sm:text-base text-silver-300 max-w-2xl mx-auto mb-8">
              {current.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {current.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D99B26]/15 border border-[#F5C451]/35 text-[#F5C451]">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-semibold text-white">{item.name}</h3>
                    <p className="text-xs text-silver-400">{item.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="mt-14 rounded-3xl border border-[#F5C451]/22 bg-[#0A0805]/74 py-5 shadow-glass">
            <Marquee>
              {marqueeTechnologies.map((tech) => (
                <div
                  key={tech}
                  className="flex items-center gap-2.5 rounded-full border border-white/20 bg-[#0B0907]/55 px-5 py-2.5 shadow-sm hover:border-[#F5C451]/60 hover:bg-[#D99B26]/20 transition-colors"
                >
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#FDE68A] to-[#D99B26]" />
                  <span className="font-heading text-sm font-medium text-silver-100 whitespace-nowrap">
                    {tech}
                  </span>
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </section>

      {/* Engineering, Security & Quality */}
      <section className="py-20 bg-[#090806]/20 border-t border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="ENGINEERING APPROACH"
            title="Security, Quality &"
            highlight="Reliability Practices"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {engineeringPractices.map((prac) => {
              const Icon = prac.icon;
              return (
                <motion.div key={prac.title} variants={fadeUp}>
                  <GlassCard className="h-full p-7">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D99B26]/20 border border-[#F5C451]/40 text-[#F5C451]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-semibold text-white">
                          {prac.title}
                        </h3>
                        <p className="mt-2 text-sm text-silver-300 leading-relaxed">
                          {prac.description}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <CTABanner
        title="Need guidance on choosing"
        highlight="your tech stack?"
        description="We help startups and businesses pick maintainable tools that match their budget, team, and roadmap."
        primaryLabel="Consult With Us"
        primaryTo="/contact"
      />
    </>
  );
}
