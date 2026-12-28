import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Box,
  Check,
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
import { Button } from '@/components/ui/Button';
import { servicesData, type ServiceItem } from '@/data/services';
import { fadeUp, staggerContainer, defaultViewport } from '@/lib/animations';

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

const GROUPS = [
  { id: 'all', label: 'All Services (11)' },
  { id: 'Engineering', label: 'Engineering' },
  { id: 'Product & Design', label: 'Design & Creative' },
  { id: 'Growth & Media', label: 'Marketing & Solutions' },
] as const;

function matchesGroup(service: ServiceItem, groupId: string) {
  if (groupId === 'all') return true;
  if (groupId === 'Engineering') {
    return ['Software Engineering', 'Web Solutions', 'Mobile Solutions', 'Product Engineering'].includes(
      service.category
    ) || service.title.includes('Software') || service.title.includes('Web') || service.title.includes('Mobile') || service.title.includes('Technology');
  }
  if (groupId === 'Product & Design') {
    return ['Design', 'Branding', 'Creative', 'Product'].some((k) =>
      service.category.toLowerCase().includes(k.toLowerCase()) || service.title.toLowerCase().includes(k.toLowerCase())
    );
  }
  return ['Marketing', 'Media', 'Editing', 'Advertising', 'Solutions'].some((k) =>
    service.category.toLowerCase().includes(k.toLowerCase()) || service.title.toLowerCase().includes(k.toLowerCase())
  );
}

/**
 * Clean, high-trust corporate 3-column Services catalog.
 * Displays clear scope, 3 concrete deliverables per card, and direct detail navigation
 * so prospective clients immediately understand every capability without needing to hover.
 */
export function ServicesSection() {
  const [activeGroup, setActiveGroup] = useState<string>('all');
  const visible = servicesData.filter((s) => matchesGroup(s, activeGroup));

  return (
    <section id="services" className="relative bg-alabaster-100 py-20 sm:py-28 border-b border-alabaster-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="OUR SERVICES"
            title="Clear, End-to-End"
            highlight="Capabilities"
            description="Every engagement is structured around concrete deliverables, clean documentation, and measurable product quality."
          />
          <Button variant="primary" to="/services" iconRight={<ArrowRight className="h-4 w-4" />}>
            Explore All Services
          </Button>
        </div>

        {/* Clean Category Filter Strip */}
        <div className="mt-10 flex flex-wrap gap-2">
          {GROUPS.map((g) => {
            const active = activeGroup === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGroup(g.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium border transition-colors ${
                  active
                    ? 'bg-obsidian-900 text-white border-obsidian-900'
                    : 'bg-white text-ink-600 border-alabaster-300 hover:border-[#2563EB] hover:text-ink-950'
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>

        {/* Corporate 3-Column Service Grid */}
        <motion.div
          key={activeGroup}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visible.map((service) => {
            const Icon = serviceIconMap[service.iconName];
            return (
              <motion.div key={service.slug} variants={fadeUp} className="h-full">
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex flex-col justify-between h-full rounded-2xl card-corporate card-corporate-hover p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#1D4ED8] group-hover:bg-obsidian-900 group-hover:text-[#60A5FA] group-hover:border-obsidian-900 transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-semibold text-ink-900 group-hover:text-[#1D4ED8] transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-sm text-ink-600 leading-relaxed line-clamp-2">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-alabaster-200 space-y-2">
                      {service.deliverables.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-ink-700">
                          <Check className="h-3.5 w-3.5 text-[#1D4ED8] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8]">
                    <span>View scope &amp; process</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
