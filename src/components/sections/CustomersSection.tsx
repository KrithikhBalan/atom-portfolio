import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Marquee } from '@/components/ui/Marquee';
import { clientLogoSlots } from '@/data/clients';
import { fadeUp, defaultViewport } from '@/lib/animations';

export function CustomersSection() {
  return (
    <section id="customers" className="relative py-20 sm:py-24 bg-[#090806]/12 border-y border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="OUR CUSTOMERS"
          title="Growing Alongside"
          highlight="Forward-Looking Partners"
        />
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
        className="mt-10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#F5C451]/20 bg-[#0A0805]/80 py-7 px-2 shadow-glass">
            <Marquee slow>
              {clientLogoSlots.map((slot) => (
                <div
                  key={slot.id}
                  className="flex h-20 w-56 items-center gap-3.5 rounded-2xl border border-[#F5C451]/20 bg-[#0F0C08]/72 px-4 shadow-glass hover:border-[#F5C451]/60 transition-colors"
                >
                  {slot.logoUrl ? (
                    <img src={slot.logoUrl} alt={slot.label} className="max-h-10 w-auto object-contain mx-auto" />
                  ) : (
                    <>
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-md"
                        style={{
                          background: `linear-gradient(135deg, ${slot.accentFrom}, ${slot.accentTo})`,
                        }}
                      >
                        <Sparkles className="h-5 w-5" />
                      </div>
                      <div className="text-left min-w-0">
                        <p className="font-heading text-xs font-semibold text-white truncate">
                          {slot.label}
                        </p>
                        <p className="text-[11px] text-silver-300 truncate">{slot.sublabel}</p>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </Marquee>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-silver-300">
          Client logos will appear here as we grow.
        </p>
      </motion.div>
    </section>
  );
}
