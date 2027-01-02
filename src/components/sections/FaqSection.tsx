import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Accordion, type AccordionItem } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { scrollToSection } from '@/lib/scroll';
import { fadeUp, defaultViewport } from '@/lib/animations';

const generalFaqs: AccordionItem[] = [
  {
    question: 'Do we receive full ownership of the code and design files?',
    answer:
      'Yes. Once the project is completed and handed over, full source code ownership, documentation, and agreed design deliverables transfer cleanly to your team.',
  },
  {
    question: 'Will our website or app work properly on phones and tablets?',
    answer:
      'Yes. Every website, web application, and mobile app we build is designed mobile-first and verified across common phone, tablet, and desktop screen sizes.',
  },
  {
    question: 'Can you build both Android and iOS mobile apps together?',
    answer:
      'Yes. Using Flutter or React Native, we engineer smooth cross-platform iOS and Android apps from a unified codebase connected cleanly to your backend or web portal.',
  },
  {
    question: 'How does the 6-month internship program work?',
    answer:
      'Interns join ATOM AI TECH for a structured 6-month period working alongside our core team on real websites, web applications, and mobile projects with mentorship and code reviews.',
  },
  {
    question: 'How do we get started on a project?',
    answer:
      'Scroll down to the Contact form below, select the service you need, and share a short summary of your idea. We will review it and reply with clear next steps.',
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      className="relative scroll-mt-20 bg-white py-16 sm:py-20 border-b border-alabaster-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-5 space-y-5 lg:sticky lg:top-28"
          >
            <div className="inline-flex items-center gap-3">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6310]">
                COMMON QUESTIONS
              </span>
              <span className="h-px w-8 bg-gradient-to-r from-[#B5841F] to-transparent" />
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-900 leading-[1.15]">
              Clear Answers Before{' '}
              <span className="text-gradient-blue">We Start</span>
            </h2>

            <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
              Quick answers about our services, handover ownership, mobile builds, and our
              6-month internship program.
            </p>

            <div className="pt-1">
              <Button
                variant="secondary"
                type="button"
                onClick={() => scrollToSection('contact')}
                iconRight={<ArrowRight className="h-4 w-4" />}
              >
                Ask a Question
              </Button>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="lg:col-span-7"
          >
            <Accordion items={generalFaqs} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
