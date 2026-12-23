import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { fadeUp, defaultViewport } from '@/lib/animations';

export function JoinTeamSection() {
  return (
    <section id="careers-banner" className="relative py-16 bg-[#090806]/10 border-y border-white/[0.08]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative overflow-hidden rounded-3xl border border-[#F5C451]/22 bg-[#0A0805]/80 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-glass"
        >
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D99B26]/20 border border-[#F5C451]/40 text-[#F5C451]">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5C451] mb-1">
                JOIN OUR TEAM
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                Build Modern Software With Us
              </h2>
              <p className="mt-2 text-sm text-silver-300 leading-relaxed">
                We welcome curious engineers, thoughtful UI/UX designers, and creative builders
                looking to make a real mark inside an agile startup.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <Button variant="primary" size="lg" to="/careers" iconRight={<ArrowRight className="h-4 w-4" />}>
              View Open Roles
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
