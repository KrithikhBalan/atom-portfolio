import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, BookOpen, Box, Globe, Smartphone, type LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { servicesData, type ServiceItem } from '@/data/services';
import { fadeUp, staggerContainer, defaultViewport } from '@/lib/animations';

export const serviceIconMap: Record<string, LucideIcon> = { Globe, Smartphone, Box, BookOpen };

const cardStyles: Record<string, { bg: string; imgBg: string; border: string; img: string; arrow: string; hover: string }> = {
  'web-and-web-app-development': {
    bg: 'bg-[#FCF9F2]',
    imgBg: 'bg-[#F0F6FF]',
    border: 'border-[#DDD3C0]',
    img: '/illustrations/web-design.webp?v=3',
    arrow: 'bg-[#111110] group-hover:bg-[#EA580C]',
    hover: 'hover:border-[#EA580C]',
  },
  'mobile-application-development': {
    bg: 'bg-[#FCF9F2]',
    imgBg: 'bg-[#FFF3EB]',
    border: 'border-[#DDD3C0]',
    img: '/illustrations/mobile-app.webp?v=3',
    arrow: 'bg-[#111110] group-hover:bg-[#EA580C]',
    hover: 'hover:border-[#EA580C]',
  },
  'product-development': {
    bg: 'bg-[#FCF9F2]',
    imgBg: 'bg-[#EEF2FF]',
    border: 'border-[#DDD3C0]',
    img: '/illustrations/product-dev.webp?v=3',
    arrow: 'bg-[#111110] group-hover:bg-[#EA580C]',
    hover: 'hover:border-[#EA580C]',
  },
  'brochure-design': {
    bg: 'bg-[#FCF9F2]',
    imgBg: 'bg-[#F5F3FF]',
    border: 'border-[#DDD3C0]',
    img: '/illustrations/brochure.webp?v=3',
    arrow: 'bg-[#111110] group-hover:bg-[#EA580C]',
    hover: 'hover:border-[#EA580C]',
  },
};

interface ServicesSectionProps {
  externalSelectedSlug?: string | null;
  onClearExternalSlug?: () => void;
  onRequestService?: (serviceTitle: string) => void;
}

export function ServicesSection({
  externalSelectedSlug,
  onClearExternalSlug,
  onRequestService,
}: ServicesSectionProps) {
  const [selected, setSelected] = useState<ServiceItem | null>(null);
  const [modalTab, setModalTab] = useState<'deliverables' | 'workflow' | 'stack'>('deliverables');

  useEffect(() => {
    if (!externalSelectedSlug) return;
    const found = servicesData.find((s) => s.slug === externalSelectedSlug);
    if (found) {
      setSelected(found);
      setModalTab('deliverables');
    }
    onClearExternalSlug?.();
  }, [externalSelectedSlug, onClearExternalSlug]);

  return (
    <section id="services" className="relative scroll-mt-20 bg-white pt-6 pb-14 sm:pt-10 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-xl mx-auto mb-10"
        >
          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <span className="h-px w-12 bg-[#0A0A0C]/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
            </span>
            <h2 className="font-heading text-3xl sm:text-[2.25rem] font-extrabold text-[#111110]">
              What We Do
            </h2>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#111110]" />
              <span className="h-px w-12 bg-[#0A0A0C]/25" />
            </span>
          </div>
          <p className="mt-2.5 text-sm sm:text-base text-[#52525B]">
            Focused digital services built to launch cleanly and scale with your goals.
          </p>
        </motion.div>

        {/* Exact 4-Card Balanced Single Row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {servicesData.map((service) => {
            const st = cardStyles[service.slug] || cardStyles['web-and-web-app-development'];
            return (
              <motion.div key={service.slug} variants={fadeUp} className="h-full">
                <button
                  type="button"
                  onClick={() => {
                    setSelected(service);
                    setModalTab('deliverables');
                  }}
                  className={`group flex flex-col justify-between text-left w-full h-full rounded-3xl border ${st.bg} ${st.border} ${st.hover} p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(10,10,12,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]`}
                >
                  <div className="w-full">
                    <div className={`mb-4 rounded-2xl overflow-hidden aspect-square ${st.imgBg}`}>
                      <img
                        src={st.img}
                        alt={service.title}
                        width={600}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#0A0A0C] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-[13px] text-[#52525B] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 w-full flex items-center justify-end">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-white shadow-sm transition-transform duration-200 group-hover:translate-x-1 ${st.arrow}`}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Inline Tabbed Service Detail Modal */}
      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title}
        maxWidthClass="max-w-3xl"
      >
        {selected && (
          <div className="space-y-5">
            <Badge variant="blue">{selected.category}</Badge>
            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              {selected.fullDescription}
            </p>

            {/* Interactive 3-tab switcher — zero wall of text */}
            <div className="inline-flex rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] p-1 gap-1">
              {(
                [
                  { id: 'deliverables', label: 'Deliverables' },
                  { id: 'workflow', label: 'Workflow' },
                  { id: 'stack', label: 'Tech Stack' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setModalTab(t.id)}
                  className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                    modalTab === t.id
                      ? 'bg-[#0A0A0C] text-white shadow-sm'
                      : 'text-[#52525B] hover:text-[#0A0A0C]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {modalTab === 'deliverables' && (
              <div className="rounded-2xl bg-[#F4F4F5] border border-[#E4E4E7] p-5 space-y-2.5">
                {selected.deliverables.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-[#27272A]">
                    <CheckCircle2 className="h-4 w-4 text-[#18181B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}

            {modalTab === 'workflow' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selected.process.map((p, idx) => (
                  <div key={p.step} className="rounded-xl bg-[#FAFAFA] border border-[#E4E4E7] p-4">
                    <span className="font-heading text-[10px] font-bold uppercase tracking-widest text-[#18181B]">
                      0{idx + 1} &middot; {p.step}
                    </span>
                    <p className="mt-1 text-xs sm:text-sm text-[#52525B]">{p.detail}</p>
                  </div>
                ))}
              </div>
            )}

            {modalTab === 'stack' && (
              <div className="rounded-2xl bg-[#F4F4F5] border border-[#E4E4E7] p-5">
                <div className="flex flex-wrap gap-2">
                  {selected.techUsed.map((t) => (
                    <Badge key={t} variant="cyan" className="px-3.5 py-1.5 text-xs">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {selected.faqs.length > 0 && <Accordion items={selected.faqs} />}

            <div className="flex justify-end gap-3 pt-3 border-t border-[#E4E4E7]">
              <Button variant="ghost" type="button" onClick={() => setSelected(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                type="button"
                onClick={() => {
                  const title = selected.title;
                  setSelected(null);
                  onRequestService?.(title);
                }}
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
