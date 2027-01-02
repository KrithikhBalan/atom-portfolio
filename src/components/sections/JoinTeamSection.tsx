import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { fadeUp, defaultViewport } from '@/lib/animations';

export function JoinTeamSection() {
  return (
    <section id="careers-banner" className="relative bg-alabaster-100 py-16 border-b border-alabaster-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="rounded-2xl card-corporate p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
        >
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#8C6310]">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6310] mb-1">
                JOIN OUR TEAM
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-900">
                6-Month Internship Program
              </h2>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                Looking to gain real-world software experience? Apply for our 6-month internship
                at ATOM AI TECH and learn directly on live digital products.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <Button variant="primary" size="lg" to="/careers" iconRight={<ArrowRight className="h-4 w-4" />}>
              Apply for Internship
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
