import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { FormField, inputBaseClass } from '@/components/ui/FormField';
import { careerHighlights, careerTracks, openRolesData } from '@/data/careers';
import { siteConfig } from '@/config/site';
import { fadeUp, defaultViewport } from '@/lib/animations';

export function JoinTeamSection() {
  const role = openRolesData[0];
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState<string>(careerTracks[0]);
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleApply = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    setError('');
    if (siteConfig.formEndpoint) {
      fetch(siteConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ type: 'Career Application', track, name, email, portfolioUrl, note }),
      }).catch(() => {});
    }
    setSubmitted(true);
  };

  return (
    <section
      id="careers"
      className="relative scroll-mt-20 bg-[#FAFAFA] py-16 sm:py-20 border-b border-[#E4E4E7]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
        >
          <SpotlightCard className="rounded-3xl bg-cta-gradient border border-[#27272A] p-7 sm:p-10 lg:p-12 text-white shadow-glow-lg">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#A1A1AA] to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E4E4E7]">
                  JOIN OUR TEAM
                </span>
                <span className="h-px w-8 bg-white/25" />
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold leading-tight">
                Career <span className="text-gradient-gold">Development</span>
              </h2>

              <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">{role.summary}</p>

              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] border border-white/15 px-3.5 py-1.5 text-xs text-[#F4F4F5]">
                <MapPin className="h-3.5 w-3.5 text-[#E4E4E7]" /> {role.location}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1 text-xs sm:text-sm text-[#D4D4D8]">
                <div>
                  <p className="font-heading font-semibold text-white mb-2">What You Will Do</p>
                  <ul className="space-y-1.5">
                    {role.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#D4D4D8] shrink-0 mt-1" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-heading font-semibold text-white mb-2">What We Value</p>
                  <ul className="space-y-1.5">
                    {role.requirements.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#D4D4D8] shrink-0 mt-1" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Button
                variant="gold"
                size="lg"
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setError('');
                  setModalOpen(true);
                }}
                iconRight={<ArrowRight className="h-4 w-4" />}
              >
                Apply Now
              </Button>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {careerHighlights.map((h) => (
                <div
                  key={h.title}
                  className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 space-y-2"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#18181B]/25 border border-[#3F3F46]/40 text-[#D4D4D8]">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <h3 className="font-heading text-sm font-semibold text-white">{h.title}</h3>
                  <p className="text-xs text-[#D4D4D8] leading-relaxed">{h.description}</p>
                </div>
              ))}
            </div>
          </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Inline Career Development Application Modal (track selector inside!) */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Career Development — Apply"
      >
        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[#18181B]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h4 className="font-heading text-xl font-bold text-[#0A0A0C]">
              Thanks, {name.trim()}!
            </h4>
            <p className="text-sm text-[#52525B] max-w-md mx-auto">
              Your <strong>{track}</strong> application summary is ready. Send your resume or
              details directly to{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-[#0A0A0C] underline">
                {siteConfig.contact.email}
              </a>
              .
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <CopyEmailButton
                label="Copy Summary"
                value={`Track: ${track}\nName: ${name}\nEmail: ${email}\nPortfolio: ${portfolioUrl || 'N/A'}\nNote: ${note || 'N/A'}`}
              />
              <Button
                variant="primary"
                size="sm"
                href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                  `[DOVA TECHNOLOGY Career] ${track} — ${name}`
                )}&body=${encodeURIComponent(
                  `Track: ${track}\nName: ${name}\nEmail: ${email}\nPortfolio: ${portfolioUrl || 'N/A'}\n\n${note}`
                )}`}
              >
                Open in Email App
              </Button>
              <Button variant="ghost" size="sm" type="button" onClick={() => setModalOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleApply} className="space-y-4" noValidate>
            <div className="flex items-center gap-2 rounded-xl bg-[#F4F4F5] border border-[#E4E4E7] px-4 py-2.5 text-xs text-[#52525B]">
              <Briefcase className="h-4 w-4 text-[#18181B]" />
              <span>Select your preferred track below and share your portfolio or GitHub.</span>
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

            <FormField id="apply-track" label="Preferred Track" required>
              <select
                id="apply-track"
                value={track}
                onChange={(e) => setTrack(e.target.value)}
                className={`${inputBaseClass} bg-white`}
              >
                {careerTracks.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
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
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Tell us about your skills and goals..."
                className={inputBaseClass}
              />
            </FormField>

            {error && <p className="text-xs text-rose-500">{error}</p>}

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
