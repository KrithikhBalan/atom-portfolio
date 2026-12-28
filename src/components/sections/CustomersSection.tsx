import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Marquee } from '@/components/ui/Marquee';
import { clientLogoSlots } from '@/data/clients';
import { fadeUp, defaultViewport } from '@/lib/animations';

export function CustomersSection() {
  return (
    <section id="customers" className="relative bg-alabaster-100 py-16 sm:py-20 border-b border-alabaster-300">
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
          <div className="rounded-2xl border border-alabaster-300 bg-[#FFFDF8] py-6 px-2 shadow-card">
            <Marquee slow>
              {clientLogoSlots.map((slot) => (
                <div
                  key={slot.id}
                  className="flex h-16 w-52 items-center gap-3 rounded-xl border border-alabaster-200 bg-alabaster-50 px-4"
                >
                  {slot.logoUrl ? (
                    <img src={slot.logoUrl} alt={slot.label} className="max-h-9 w-auto object-contain mx-auto" />
                  ) : (
                    <>
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-alabaster-200 text-ink-500">
                        <Building2 className="h-4 w-4" />
                      </div>
                      <div className="text-left min-w-0">
                        <p className="font-heading text-xs font-semibold text-ink-700 truncate">
                          {slot.label}
                        </p>
                        <p className="text-[11px] text-ink-400 truncate">{slot.sublabel}</p>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </Marquee>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-ink-500">
          Client logos will appear here as we grow.
        </p>
      </motion.div>
    </section>
  );
}
