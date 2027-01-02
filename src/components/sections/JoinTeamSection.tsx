import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { FormField, inputBaseClass } from '@/components/ui/FormField';
import { careerBenefits, openRolesData } from '@/data/careers';
import { siteConfig } from '@/config/site';
import { fadeUp, defaultViewport } from '@/lib/animations';

export function JoinTeamSection() {
  const internship = openRolesData[0];
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const openModal = () => {
    setSubmitted(false);
    setFormError('');
    setModalOpen(true);
  };

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please provide your full name and a valid email address.');
      return;
    }
    setFormError('');

    if (siteConfig.formEndpoint) {
      fetch(siteConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          type: 'Internship Application',
          role: internship.title,
          name,
          email,
          portfolioUrl,
          note,
        }),
      }).catch(() => {});
    }
    setSubmitted(true);
  };

  return (
    <section
      id="internship"
      className="relative scroll-mt-20 bg-alabaster-100 py-16 sm:py-20 border-b border-alabaster-300"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative overflow-hidden rounded-3xl bg-cta-gradient border border-obsidian-700 p-7 sm:p-10 lg:p-12 text-white shadow-glow-lg"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#D9A438] to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Main 6-Month Internship Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6BF67]">
                  JOIN OUR TEAM
                </span>
                <span className="h-px w-8 bg-white/25" />
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl font-bold leading-tight">
                6-Month <span className="text-gradient-gold">Internship Program</span>
              </h2>

              <p className="text-sm sm:text-base text-[#D6D0C4] leading-relaxed">
                {internship.summary}
              </p>

              <div className="flex flex-wrap gap-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] border border-white/15 px-3.5 py-1.5 text-[#FEF3C7]">
                  <Clock className="h-3.5 w-3.5 text-[#E6BF67]" /> Duration: 6 Months
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] border border-white/15 px-3.5 py-1.5 text-[#FEF3C7]">
                  <MapPin className="h-3.5 w-3.5 text-[#E6BF67]" /> {internship.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] border border-white/15 px-3.5 py-1.5 text-[#FEF3C7]">
                  <GraduationCap className="h-3.5 w-3.5 text-[#E6BF67]" /> Intern Only
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 text-xs sm:text-sm text-[#D6D0C4]">
                <div>
                  <p className="font-heading font-semibold text-white mb-2">
                    What You Will Work On
                  </p>
                  <ul className="space-y-1.5">
                    {internship.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#E6BF67] shrink-0 mt-1" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-heading font-semibold text-white mb-2">What We Look For</p>
                  <ul className="space-y-1.5">
                    {internship.requirements.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#E6BF67] shrink-0 mt-1" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  variant="gold"
                  size="lg"
                  type="button"
                  onClick={openModal}
                  iconRight={<ArrowRight className="h-4 w-4" />}
                >
                  Apply for 6-Month Internship
                </Button>
              </div>
            </div>

            {/* Right: 4 Program Benefit Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {careerBenefits.map((b) => (
                <div
                  key={b.title}
                  className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 space-y-2"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D9A438]/15 border border-[#D9A438]/30 text-[#F0C665]">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <h3 className="font-heading text-sm font-semibold text-white">{b.title}</h3>
                  <p className="text-xs text-[#C4BDB0] leading-relaxed">{b.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Inline Internship Application Modal (stays on the same page!) */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`Apply: ${internship.title}`}
      >
        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-bronze-50 border border-bronze-200 text-[#8C6310]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h4 className="font-heading text-xl font-bold text-ink-900">Application Recorded</h4>
            <p className="text-sm text-ink-600 max-w-md mx-auto">
              Thank you for applying for the 6-Month Internship at ATOM AI TECH! You can also email
              your resume or portfolio directly to{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-[#8C6310] underline">
                {siteConfig.contact.email}
              </a>
              .
            </p>
            <Button variant="primary" type="button" onClick={() => setModalOpen(false)}>
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleApplySubmit} className="space-y-4" noValidate>
            <div className="flex items-center gap-2 rounded-xl bg-alabaster-100 border border-alabaster-300 px-4 py-2.5 text-xs text-ink-600">
              <Briefcase className="h-4 w-4 text-[#8C6310]" />
              <span>
                Program: <strong className="text-ink-900">{internship.title}</strong> (
                {internship.location})
              </span>
            </div>

            <FormField id="apply-name" label="Full Name" required>
              <input
                id="apply-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className={inputBaseClass}
              />
            </FormField>

            <FormField id="apply-email" label="Email Address" required>
              <input
                id="apply-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputBaseClass}
              />
            </FormField>

            <FormField id="apply-portfolio" label="Portfolio / GitHub / LinkedIn URL">
              <input
                id="apply-portfolio"
                type="url"
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                placeholder="https://github.com/..."
                className={inputBaseClass}
              />
            </FormField>

            <FormField id="apply-note" label="Brief Introduction">
              <textarea
                id="apply-note"
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Tell us about your skills and what you want to learn over the 6 months..."
                className={inputBaseClass}
              />
            </FormField>

            {formError && <p className="text-xs text-rose-500">{formError}</p>}

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" iconRight={<ArrowRight className="h-4 w-4" />}>
                Submit Application
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </section>
  );
}
