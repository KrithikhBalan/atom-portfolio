import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Box,
  Check,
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
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { servicesData, type ServiceItem } from '@/data/services';
import { fadeUp, staggerContainer } from '@/lib/animations';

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
  { id: 'all', label: 'All Services (5)' },
  { id: 'Engineering', label: 'Web, Mobile & Product' },
  { id: 'Design & Brand', label: 'Brochure Design' },
] as const;

interface ServicesSectionProps {
  externalSelectedSlug?: string | null;
  onClearExternalSlug?: () => void;
  onRequestService?: (serviceTitle: string) => void;
}

/**
 * Balanced 2 + 3 single-page Services catalog (ZERO empty grid holes!).
 * Clicking any service opens a full inline detail Modal right on the same page.
 */
export function ServicesSection({
  externalSelectedSlug,
  onClearExternalSlug,
  onRequestService,
}: ServicesSectionProps) {
  const [activeGroup, setActiveGroup] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (externalSelectedSlug) {
      const found = servicesData.find((s) => s.slug === externalSelectedSlug);
      if (found) setSelectedService(found);
      onClearExternalSlug?.();
    }
  }, [externalSelectedSlug, onClearExternalSlug]);

  const visible =
    activeGroup === 'all'
      ? servicesData
      : servicesData.filter((s) => s.category === activeGroup);

  const handleRequest = (service: ServiceItem) => {
    setSelectedService(null);
    onRequestService?.(service.title);
  };

  return (
    <section
      id="services"
      className="relative scroll-mt-20 bg-alabaster-100 py-16 sm:py-20 border-b border-alabaster-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="OUR SERVICES"
            title="Clear, End-to-End"
            highlight="Capabilities"
            description="Click any service to view full deliverables, stack, process, and FAQs right here on this page."
          />

          <div className="flex flex-wrap gap-2">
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
                      : 'bg-white text-ink-600 border-alabaster-300 hover:border-[#B5841F] hover:text-ink-950'
                  }`}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 2 + 3 grid when viewing All (ZERO empty slot!) */}
        <motion.div
          key={activeGroup}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className={`mt-10 grid gap-6 ${
            activeGroup === 'all'
              ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visible.map((service, idx) => {
            const Icon = serviceIconMap[service.iconName];
            const isTopRow = activeGroup === 'all' && idx < 2;
            const spanClass =
              activeGroup === 'all'
                ? isTopRow
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2'
                : '';

            return (
              <motion.div key={service.slug} variants={fadeUp} className={`h-full ${spanClass}`}>
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="group flex flex-col justify-between text-left w-full h-full rounded-2xl card-corporate card-corporate-hover p-6 sm:p-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B5841F]"
                >
                  <div className="w-full">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#8C6310] group-hover:bg-obsidian-900 group-hover:text-[#F0C665] group-hover:border-obsidian-900 transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                        {service.category}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg sm:text-xl font-semibold text-ink-900 group-hover:text-[#8C6310] transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-alabaster-200 space-y-2">
                      {service.deliverables.slice(0, isTopRow ? 4 : 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-[13px] text-ink-700">
                          <Check className="h-3.5 w-3.5 text-[#8C6310] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {isTopRow && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {service.techUsed.slice(0, 5).map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-alabaster-100 border border-alabaster-300 px-2.5 py-0.5 text-[11px] font-medium text-ink-600"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-[#8C6310]">
                    <span>View scope, stack &amp; FAQs</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Inline Service Detail Modal (stays on the same page!) */}
      <Modal
        isOpen={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        title={selectedService?.title}
        maxWidthClass="max-w-3xl"
      >
        {selectedService && (
          <div className="space-y-6">
            <div className="space-y-3">
              <Badge variant="blue">{selectedService.category}</Badge>
              <p className="text-sm sm:text-base text-ink-700 leading-relaxed">
                {selectedService.fullDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-alabaster-50 border border-alabaster-300 p-5">
                <h4 className="font-heading text-sm font-semibold text-ink-900 mb-3">
                  Key Deliverables
                </h4>
                <ul className="space-y-2">
                  {selectedService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-ink-700">
                      <CheckCircle2 className="h-4 w-4 text-[#8C6310] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-alabaster-50 border border-alabaster-300 p-5">
                <h4 className="font-heading text-sm font-semibold text-ink-900 mb-3">
                  Tools &amp; Stack Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedService.techUsed.map((t) => (
                    <Badge key={t} variant="cyan">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-heading text-sm font-semibold text-ink-900 mb-3">
                Delivery Workflow
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedService.process.map((p, idx) => (
                  <div
                    key={p.step}
                    className="rounded-xl bg-white border border-alabaster-300 p-3.5"
                  >
                    <span className="font-heading text-[10px] font-bold uppercase tracking-widest text-[#8C6310]">
                      0{idx + 1} · {p.step}
                    </span>
                    <p className="mt-1 text-xs text-ink-600 leading-relaxed">{p.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {selectedService.faqs.length > 0 && (
              <div>
                <h4 className="font-heading text-sm font-semibold text-ink-900 mb-3">
                  Common Questions
                </h4>
                <Accordion items={selectedService.faqs} />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-alabaster-300">
              <Button variant="ghost" type="button" onClick={() => setSelectedService(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                type="button"
                onClick={() => handleRequest(selectedService)}
                iconRight={<ArrowRight className="h-4 w-4" />}
              >
                Request This Service
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
