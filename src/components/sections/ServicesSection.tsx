import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Box,
  CheckCircle2,
  Code2,
  Cpu,
  Film,
  Globe,
  Layers,
  Megaphone,
  MessageSquare,
  Palette,
  PenTool,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { servicesData, type ServiceItem } from '@/data/services';
import { scrollToSection } from '@/lib/scroll';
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

interface ServicesSectionProps {
  externalSelectedSlug?: string | null;
  onClearExternalSlug?: () => void;
  onRequestService?: (serviceTitle: string) => void;
}

const cardStyles: Record<
  string,
  {
    bg: string;
    border: string;
    img: string;
    arrowBg: string;
    hoverBorder: string;
  }
> = {
  'website-design-development': {
    bg: 'bg-[#EFF6FF]',
    border: 'border-[#DCEAFE]',
    img: '/illustrations/web-design.webp',
    arrowBg: 'bg-[#2E6BE6] group-hover:bg-[#1D4ED8]',
    hoverBorder: 'hover:border-[#93C5FD]',
  },
  'web-application-development': {
    bg: 'bg-[#F3F0FF]',
    border: 'border-[#E4DCFF]',
    img: '/illustrations/web-app.webp',
    arrowBg: 'bg-[#6D4AFF] group-hover:bg-[#5436E8]',
    hoverBorder: 'hover:border-[#C4B5FD]',
  },
  'mobile-application-development': {
    bg: 'bg-[#FFF4ED]',
    border: 'border-[#FFE2CE]',
    img: '/illustrations/mobile-app.webp',
    arrowBg: 'bg-[#F97316] group-hover:bg-[#EA580C]',
    hoverBorder: 'hover:border-[#FDBA74]',
  },
  'product-development': {
    bg: 'bg-[#EEF2FF]',
    border: 'border-[#DCE3FF]',
    img: '/illustrations/product-dev.webp',
    arrowBg: 'bg-[#2563EB] group-hover:bg-[#1D4ED8]',
    hoverBorder: 'hover:border-[#A5B4FC]',
  },
  'brochure-design': {
    bg: 'bg-[#F5F3FF]',
    border: 'border-[#E5DFFF]',
    img: '/illustrations/brochure.webp',
    arrowBg: 'bg-[#5B47E8] group-hover:bg-[#4338CA]',
    hoverBorder: 'hover:border-[#C4B5FD]',
  },
};

/**
 * Pastel 3D-illustrated "What We Do" 3×2 symmetric grid matching the reference agency design.
 * Clicking any service opens its full detail Modal right on the same page.
 */
export function ServicesSection({
  externalSelectedSlug,
  onClearExternalSlug,
  onRequestService,
}: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (externalSelectedSlug) {
      const found = servicesData.find((s) => s.slug === externalSelectedSlug);
      if (found) setSelectedService(found);
      onClearExternalSlug?.();
    }
  }, [externalSelectedSlug, onClearExternalSlug]);

  const handleRequest = (service: ServiceItem) => {
    setSelectedService(null);
    onRequestService?.(service.title);
  };

  return (
    <section
      id="services"
      className="relative scroll-mt-20 bg-white pt-10 pb-14 sm:pt-14 sm:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Heading with horizontal flanking lines */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="text-center max-w-xl mx-auto mb-10 sm:mb-12"
        >
          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <span className="h-px w-12 bg-[#0B1033]/25" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#2E6BE6]" />
            </span>
            <h2 className="font-heading text-3xl sm:text-[2.35rem] font-extrabold text-[#0B1033]">
              What We Do
            </h2>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6D4AFF]" />
              <span className="h-px w-12 bg-[#0B1033]/25" />
            </span>
          </div>
          <p className="mt-2.5 text-sm sm:text-base text-[#5B6482]">
            Powerful digital solutions tailored to your business goals — click any card for full
            deliverables &amp; FAQs.
          </p>
        </motion.div>

        {/* Symmetric 3×2 Pastel Service Cards + Midnight Navy Custom CTA Card */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {servicesData.map((service) => {
            const style = cardStyles[service.slug] || cardStyles['website-design-development'];
            return (
              <motion.div key={service.slug} variants={fadeUp} className="h-full">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className={`group flex flex-col justify-between text-left w-full h-full rounded-3xl border ${style.bg} ${style.border} ${style.hoverBorder} p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(11,16,51,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AFF]`}
                >
                  <div className="w-full">
                    <div className="mb-5 flex items-center justify-center rounded-2xl overflow-hidden aspect-[4/3]">
                      <img
                        src={style.img}
                        alt={service.title}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <h3 className="font-heading text-xl font-bold text-[#0B1033] leading-snug">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-[#4E5775] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 w-full flex items-center justify-between pt-2">
                    <span className="text-xs font-semibold text-[#4E5775] group-hover:text-[#0B1033] transition-colors">
                      {service.deliverables.length} Key Deliverables
                    </span>
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-white shadow-sm transition-transform duration-200 group-hover:translate-x-1 ${style.arrowBg}`}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}

          {/* 6th Balanced Midnight Navy Card (Zero empty slot!) */}
          <motion.div variants={fadeUp} className="h-full">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group flex flex-col justify-between text-left w-full h-full rounded-3xl bg-cta-gradient border border-[#1E2A6B] p-7 text-white shadow-glow-lg transition-all duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
            >
              <div className="space-y-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 border border-white/15 text-[#93C5FD]">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#93C5FD]">
                  CUSTOM BUILD
                </span>
                <h3 className="font-heading text-2xl font-bold leading-snug">
                  Need Something Tailored?
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  Combining a website, web dashboard, mobile app, or brochure? Share your idea and
                  let&apos;s plan the right build together.
                </p>
              </div>

              <div className="mt-8 w-full flex items-center justify-between pt-4 border-t border-white/15">
                <span className="text-sm font-semibold text-white">Start a Conversation</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#6D4AFF] text-white transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          </motion.div>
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
              <p className="text-sm sm:text-base text-[#4E5775] leading-relaxed">
                {selectedService.fullDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-[#F4F6FD] border border-[#DCE2F2] p-5">
                <h4 className="font-heading text-sm font-semibold text-[#0B1033] mb-3">
                  Key Deliverables
                </h4>
                <ul className="space-y-2">
                  {selectedService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#2C3454]">
                      <CheckCircle2 className="h-4 w-4 text-[#6D4AFF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#F4F6FD] border border-[#DCE2F2] p-5">
                <h4 className="font-heading text-sm font-semibold text-[#0B1033] mb-3">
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
              <h4 className="font-heading text-sm font-semibold text-[#0B1033] mb-3">
                Delivery Workflow
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedService.process.map((p, idx) => (
                  <div
                    key={p.step}
                    className="rounded-xl bg-white border border-[#DCE2F2] p-3.5"
                  >
                    <span className="font-heading text-[10px] font-bold uppercase tracking-widest text-[#6D4AFF]">
                      0{idx + 1} &middot; {p.step}
                    </span>
                    <p className="mt-1 text-xs text-[#4E5775] leading-relaxed">{p.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {selectedService.faqs.length > 0 && (
              <div>
                <h4 className="font-heading text-sm font-semibold text-[#0B1033] mb-3">
                  Common Questions
                </h4>
                <Accordion items={selectedService.faqs} />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#DCE2F2]">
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
