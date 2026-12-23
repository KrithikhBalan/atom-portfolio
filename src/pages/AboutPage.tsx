import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Compass,
  Eye,
  HeartHandshake,
  Layers,
  PenTool,
  Rocket,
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

const workflowSteps = [
  {
    phase: '01',
    icon: Compass,
    title: 'Discover',
    description:
      'Understand your business objectives, target users, constraints, and technical landscape before writing a single line of code.',
  },
  {
    phase: '02',
    icon: PenTool,
    title: 'Design',
    description:
      'Map information architecture, wireframes, and interactive UI/UX prototypes in Figma for early visual validation.',
  },
  {
    phase: '03',
    icon: Code2,
    title: 'Develop',
    description:
      'Build modular frontend, backend, and mobile components in iterative sprints with clean code and automated checks.',
  },
  {
    phase: '04',
    icon: Rocket,
    title: 'Deploy',
    description:
      'Configure cloud hosting, security headers, monitoring, and smooth production rollouts with complete documentation.',
  },
  {
    phase: '05',
    icon: HeartHandshake,
    title: 'Support',
    description:
      'Stay available after launch for refinements, maintenance, and new feature iterations as your business grows.',
  },
];

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        path="/about"
        description="Learn about Smart Intelligent Solution—our startup story, mission, vision, values, and how we take software ideas from discovery to support."
      />

      <PageHero
        eyebrow="ABOUT SMART INTELLIGENT SOLUTION"
        title="Engineering Modern Digital"
        highlight="Foundations"
        description="We are a software development and digital solutions startup focused on helping businesses build reliable web, mobile, software, and brand experiences."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Story + Mission/Vision */}
      <section className="py-20 sm:py-24 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="lg:col-span-6 space-y-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F5C451]">
                OUR STORY
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white leading-tight">
                Started With a Simple Goal: Build Software That Works Beautifully
              </h2>
              <p className="text-sm sm:text-base text-silver-300 leading-relaxed">
                Smart Intelligent Solution was founded as an independent technology studio and
                software startup to bridge the gap between sharp visual design and dependable
                full-stack engineering.
              </p>
              <p className="text-sm sm:text-base text-silver-300 leading-relaxed">
                Too often, growing businesses have to coordinate separately between web designers,
                mobile developers, cloud engineers, and media creators. We bring these capabilities
                together in one cohesive workflow—making it straightforward to launch, brand, and
                scale digital products cleanly.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="lg:col-span-6 grid grid-cols-1 gap-5"
            >
              <motion.div variants={fadeUp}>
                <GlassCard className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D99B26]/20 border border-[#F5C451]/40 text-[#F5C451]">
                      <Compass className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-white">Our Mission</h3>
                      <p className="mt-1.5 text-sm text-silver-300 leading-relaxed">
                        To design, develop, and deliver modern software, web, and mobile solutions
                        that empower organizations to operate smarter and communicate clearly in a
                        digital world.
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div variants={fadeUp}>
                <GlassCard className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5C451]/20 border border-[#FDE68A]/40 text-[#FDE68A]">
                      <Eye className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-white">Our Vision</h3>
                      <p className="mt-1.5 text-sm text-silver-300 leading-relaxed">
                        To grow into a trusted technology partner known for engineering integrity,
                        human-centered UI/UX craft, and dependable long-term digital solutions.
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 sm:py-24 bg-[#090806]/20 border-y border-white/[0.08]">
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
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#D99B26]/15 border border-[#F5C451]/35 text-[#F5C451]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-base font-semibold text-white">{v.title}</h3>
                    <p className="mt-2 text-sm text-silver-300 leading-relaxed">{v.description}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* How We Work Timeline */}
      <section className="py-20 sm:py-24 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="HOW WE WORK"
            title="From Discovery to"
            highlight="Long-Term Support"
            description="A transparent five-stage delivery process designed to keep projects predictable and collaborative."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="mt-14 grid grid-cols-1 md:grid-cols-5 gap-5"
          >
            {workflowSteps.map((step) => {
              const Icon = step.icon;
              return (
                <motion.div key={step.phase} variants={fadeUp}>
                  <GlassCard className="h-full p-5 relative">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D99B26]/20 border border-[#F5C451]/40 text-[#F5C451]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-heading text-xl font-bold text-white/20">
                        {step.phase}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-white">{step.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm text-silver-300 leading-relaxed">
                      {step.description}
                    </p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Growing Team / Open Positions Prompt (no fake profiles) */}
      <section className="py-16 bg-[#090806]/20 border-t border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GlassCard hoverGlow={false} className="p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F5C451]/15 border border-[#F5C451]/35 text-[#FDE68A]">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-bold text-white">
                  We Are Growing Our Founding Team
                </h2>
                <p className="mt-2 text-sm text-silver-300 leading-relaxed">
                  Smart Intelligent Solution is actively welcoming talented developers, UI/UX
                  designers, and creative specialists. Explore our open roles to collaborate with us.
                </p>
              </div>
            </div>
            <Button variant="primary" to="/careers" iconRight={<ArrowRight className="h-4 w-4" />}>
              See Open Positions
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
