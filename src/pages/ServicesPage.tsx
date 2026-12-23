import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { Tabs } from '@/components/ui/Tabs';
import { CTABanner } from '@/components/ui/CTABanner';
import { servicesData } from '@/data/services';
import { serviceIconMap } from '@/components/sections/ServicesSection';
import { fadeUp } from '@/lib/animations';

const categories = [
  { id: 'All', label: 'All Services' },
  { id: 'Engineering', label: 'Engineering' },
  { id: 'Design & Brand', label: 'Design & Brand' },
  { id: 'Growth & Strategy', label: 'Growth & Strategy' },
];

export function ServicesPage() {
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All'
      ? servicesData
      : servicesData.filter((s) => s.category === filter);

  return (
    <>
      <SEO
        title="Services"
        path="/services"
        description="Explore all software development, web & mobile application, UI/UX design, branding, media editing, and technology solution services at Smart Intelligent Solution."
      />

      <PageHero
        eyebrow="OUR SERVICES"
        title="Complete Software, Design &"
        highlight="Technology Services"
        description="Every service we offer is crafted to work seamlessly together—combining clean architecture, thoughtful design, and practical business focus."
        breadcrumbs={[{ label: 'Services' }]}
      >
        <Tabs
          tabs={categories}
          activeTab={filter}
          onChange={setFilter}
          layoutId="services-filter-tabs"
        />
      </PageHero>

      <section className="py-20 sm:py-24 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((service) => {
              const Icon = serviceIconMap[service.iconName];
              return (
                <motion.div
                  key={service.slug}
                  layout
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                >
                  <Link to={`/services/${service.slug}`} className="group block h-full">
                    <GlassCard className="h-full flex flex-col justify-between p-6">
                      <div>
                        <div className="mb-5 flex items-center justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F5C451]/22 to-[#D99B26]/12 border border-[#F5C451]/40 text-[#FDE68A]">
                            <Icon className="h-6 w-6" />
                          </div>
                          <span className="text-[11px] font-medium uppercase tracking-wider text-silver-400">
                            {service.category}
                          </span>
                        </div>
                        <h2 className="font-heading text-xl font-semibold text-white group-hover:text-[#FDE68A] transition-colors">
                          {service.title}
                        </h2>
                        <p className="mt-2.5 text-sm text-silver-300 leading-relaxed">
                          {service.shortDescription}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                        <span className="text-silver-400">
                          {service.deliverables.length} Key Deliverables
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#F5C451]">
                          View Details <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </GlassCard>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <CTABanner
        title="Not sure which service"
        highlight="fits best?"
        description="Tell us what problem you are solving and we will recommend a clear, practical technical and creative plan."
        primaryLabel="Talk to Us"
        primaryTo="/contact"
      />
    </>
  );
}
