import { motion } from 'framer-motion';
import { ArrowRight, Compass, Eye, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { slideLeft, slideRight, fadeUp, defaultViewport } from '@/lib/animations';

const processSteps = [
  { num: '01', title: 'Discover', desc: 'Goals, scope & technical requirements aligned upfront.' },
  { num: '02', title: 'Design', desc: 'Clear UX flows, wireframes & interactive prototypes.' },
  { num: '03', title: 'Engineer', desc: 'Agile full-stack sprints with regular working demos.' },
  { num: '04', title: 'Support', desc: 'Thorough QA, cloud launch & ongoing care.' },
];

export function IntroSection() {
  return (
    <section id="intro" className="relative bg-white py-20 sm:py-28 border-b border-alabaster-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Executive Positioning */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6310]">
                ABOUT AUTUMN AI TECH
              </span>
              <span className="h-px w-8 bg-gradient-to-r from-[#B5841F] to-transparent" />
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-ink-900 leading-[1.15]">
              A Focused Technology Partner for{' '}
              <span className="text-gradient-blue">Modern Businesses</span>
            </h2>

            <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
              AUTUMN AI TECH turns business challenges into dependable digital products. Without
              unnecessary agency layers, we combine UI/UX discipline, full-stack engineering, and
              practical AI automation to ship software that earns user trust from day one.
            </p>

            <ul className="space-y-2.5 text-sm text-ink-700 pt-1">
              {[
                'Direct collaboration with the engineers and designers building your product',
                'Clear milestone scopes, maintainable codebases, and full documentation',
                'Security-conscious architecture built to scale smoothly as you grow',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#8C6310] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Button variant="secondary" to="/about" iconRight={<ArrowRight className="h-4 w-4" />}>
                Learn About Our Company
              </Button>
            </div>
          </motion.div>

          {/* Right: Clean Mission & Vision Cards */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-6 space-y-5"
          >
            <div className="rounded-2xl card-corporate border-l-4 border-l-[#B5841F] p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#8C6310]">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C6310]">
                    OUR MISSION
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-ink-900">
                    Purpose-Built Engineering
                  </h3>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                    Deliver clean, scalable software, web, mobile, and AI-assisted solutions that
                    solve real operational problems with measurable clarity and craft.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl card-corporate border-l-4 border-l-obsidian-900 p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-alabaster-200 border border-alabaster-300 text-ink-900">
                  <Eye className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-500">
                    OUR VISION
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-ink-900">
                    Long-Term Digital Partner
                  </h3>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                    Become the trusted engineering and product studio for forward-looking companies
                    stepping confidently into an AI-enabled digital future.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Compact 4-Step Engagement Strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-16 pt-12 border-t border-alabaster-300 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {processSteps.map((step) => (
            <div key={step.num} className="space-y-2">
              <span className="font-heading text-xs font-bold tracking-wider text-[#8C6310]">
                STEP {step.num}
              </span>
              <h3 className="font-heading text-base font-semibold text-ink-900">{step.title}</h3>
              <p className="text-sm text-ink-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
