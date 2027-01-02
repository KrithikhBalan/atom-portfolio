import { motion } from 'framer-motion';
import {
  ArrowRight,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { CTABanner } from '@/components/ui/CTABanner';
import { fadeUp, staggerContainer, defaultViewport } from '@/lib/animations';

const values = [
  {
    icon: Sparkles,
    title: 'Clarity Over Complexity',
    description:
      'We believe the best digital tools feel straightforward to use while staying cleanly engineered underneath.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest Craftsmanship',
    description:
      'We communicate realistically, write maintainable code, and treat every project with care rather than shortcuts.',
  },
  {
    icon: HeartHandshake,
    title: 'Collaborative Partnership',
    description:
      'We work closely alongside founders and business teams so technical choices always match business goals.',
  },
  {
    icon: Layers,
    title: 'Continuous Evolution',
    description:
      'Technology moves quickly—we keep learning and refining our methods so our clients benefit from modern standards.',
  },
];

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        path="/about"
        description="Learn about ATOM AI TECH—our startup story, values, and commitment to building reliable digital products."
      />

      <PageHero
        eyebrow="ABOUT ATOM AI TECH"
        title="Engineering Modern Digital"
        highlight="Foundations"
        description="We are a software development and digital solutions startup focused on helping businesses build reliable web, mobile, and product experiences."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Story */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="space-y-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C6310]">
              OUR STORY
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-900 leading-tight">
              Started With a Simple Goal: Build Software That Works Beautifully
            </h2>
            <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
              ATOM AI TECH was founded as an independent technology studio and software startup to
              bridge the gap between sharp visual presentation and dependable full-stack
              engineering.
            </p>
            <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
              Too often, growing businesses have to coordinate separately across disconnected teams
              for websites, web apps, mobile builds, and company brochures. We bring these focused
              capabilities together in one cohesive workflow—making it straightforward to launch and
              scale digital products cleanly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 sm:py-24 bg-alabaster-100 border-y border-alabaster-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="OUR VALUES"
            title="Principles That Guide"
            highlight="Every Build"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <motion.div key={v.title} variants={fadeUp}>
                  <GlassCard className="h-full p-6">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#8C6310]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-base font-semibold text-ink-900">{v.title}</h3>
                    <p className="mt-2 text-sm text-ink-600 leading-relaxed">{v.description}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Internship Prompt */}
      <section className="py-16 bg-white border-t border-alabaster-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GlassCard hoverGlow={false} className="p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-bronze-50 border border-bronze-200 text-[#8C6310]">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-bold text-ink-900">
                  6-Month Internship Program
                </h2>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                  ATOM AI TECH currently welcomes motivated learners through our structured
                  6-month internship program.
                </p>
              </div>
            </div>
            <Button variant="primary" to="/careers" iconRight={<ArrowRight className="h-4 w-4" />}>
              View Internship Details
            </Button>
          </GlassCard>
        </div>
      </section>

      <CTABanner
        title="Ready to discuss your"
        highlight="next digital project?"
        description="Reach out with your goals, timeline, or questions—we would love to learn what you are building."
        primaryLabel="Contact Us"
        primaryTo="/contact"
      />
    </>
  );
}
