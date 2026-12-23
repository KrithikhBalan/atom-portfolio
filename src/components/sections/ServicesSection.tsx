import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  CheckCircle2,
  Code2,
  Cpu,
  Film,
  Globe,
  Layers,
  Megaphone,
  Palette,
  PenTool,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { servicesData, type ServiceItem } from '@/data/services';
import { fadeUp, defaultViewport } from '@/lib/animations';

export const serviceIconMap: Record<ServiceItem['iconName'], LucideIcon> = {
  Code2,
  Globe,
  Layers,
  Smartphone,
  Box,
  PenTool,
  Palette,
  BookOpen,
  Film,
  Megaphone,
  Cpu,
};

/**
 * Modern editorial split-spotlight Services layout:
 * Left: sleek numbered architectural index (01-11).
 * Right: sticky floating glass spotlight showing deliverables & stack.
 */
export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = servicesData[activeIndex];
  const ActiveIcon = serviceIconMap[activeService.iconName];

  return (
    <section id="services" className="relative py-28 sm:py-36 bg-[#090806]/10 border-y border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="02 · OUR SERVICES"
            title="End-to-End Digital"
            highlight="Capabilities"
            description="Hover or select any capability to preview deliverables—click through for full architecture, FAQs, and process."
          />
          <Button variant="secondary" to="/services" iconRight={<ArrowRight className="h-4 w-4" />}>
            All 11 Services
          </Button>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left: Clean editorial rows */}
          <div className="lg:col-span-7 divide-y divide-white/10 rounded-3xl border border-[#F5C451]/22 bg-[#0A0805]/74 overflow-hidden shadow-glass">
            {servicesData.map((service, idx) => {
              const Icon = serviceIconMap[service.iconName];
              const isActive = idx === activeIndex;
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={`group flex items-center justify-between gap-4 px-5 sm:px-7 py-4 transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#D99B26]/20 via-[#F5C451]/10 to-transparent'
                      : 'hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`font-heading text-xs font-bold tabular-nums ${
                        isActive ? 'text-[#F5C451]' : 'text-silver-500'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? 'border-[#F5C451]/50 bg-[#D99B26]/20 text-[#FDE68A]'
                          : 'border-white/10 bg-white/[0.04] text-silver-300'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h3
                        className={`font-heading text-sm sm:text-base font-semibold truncate transition-colors ${
                          isActive ? 'text-[#FDE68A]' : 'text-white group-hover:text-[#FDE68A]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="hidden sm:block text-xs text-silver-400 truncate">
                        {service.category}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? 'text-[#F5C451] translate-x-0.5 -translate-y-0.5'
                        : 'text-silver-500 group-hover:text-white'
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right: Sticky Spotlight Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-3xl border border-[#F5C451]/30 bg-[#0A0805]/76 p-7 sm:p-8 shadow-glass space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F5C451]/25 to-[#D99B26]/15 border border-[#F5C451]/45 text-[#FDE68A]">
                  <ActiveIcon className="h-6 w-6" />
                </div>
                <Badge variant="blue">{activeService.category}</Badge>
              </div>

              <div>
                <h3 className="font-heading text-2xl font-bold text-white">
                  {activeService.title}
                </h3>
                <p className="mt-3 text-sm text-silver-200 leading-relaxed">
                  {activeService.fullDescription}
                </p>
              </div>

              <div className="space-y-2.5 border-t border-white/10 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C451]">
                  KEY DELIVERABLES
                </p>
                {activeService.deliverables.map((d) => (
                  <div key={d} className="flex items-start gap-2.5 text-xs sm:text-sm text-silver-200">
                    <CheckCircle2 className="h-4 w-4 text-[#F5C451] shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeService.techUsed.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-[11px] text-silver-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Button
                variant="primary"
                to={`/services/${activeService.slug}`}
                iconRight={<ArrowRight className="h-4 w-4" />}
                className="w-full"
              >
                Explore {activeService.title}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
