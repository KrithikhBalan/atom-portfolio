import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { FormField, inputBaseClass } from '@/components/ui/FormField';
import { careerBenefits, openRolesData, type CareerRole } from '@/data/careers';
import { siteConfig } from '@/config/site';
import { fadeUp, staggerContainer, defaultViewport } from '@/lib/animations';

export function CareersPage() {
  const [selectedRole, setSelectedRole] = useState<CareerRole | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const openModal = (role: CareerRole) => {
    setSelectedRole(role);
    setSubmitted(false);
    setFormError('');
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
          type: 'Career Application',
          role: selectedRole?.title || 'General Interest',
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
    <>
      <SEO
        title="Internship Program"
        path="/careers"
        description="Apply for the 6-month internship program at ATOM AI TECH and gain hands-on experience building websites, web apps, and mobile solutions."
      />

      <PageHero
        eyebrow="INTERNSHIP AT ATOM AI TECH"
        title="6-Month"
        highlight="Internship Program"
        description="Build practical skills on real-world web, mobile, and product projects during our focused 6-month internship."
        breadcrumbs={[{ label: 'Careers' }]}
      />

      {/* Culture & Benefits */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="OUR CULTURE"
            title="Why Build With"
            highlight="Our Team"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {careerBenefits.map((b) => (
              <motion.div key={b.title} variants={fadeUp}>
                <GlassCard className="h-full p-6">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-bronze-50 border border-bronze-200 text-[#8C6310]">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-ink-900">{b.title}</h3>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed">{b.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-20 bg-alabaster-100 border-t border-alabaster-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="OPEN INTERNSHIP"
            title="6-Month Intern"
            highlight="Opportunity"
            description="We are currently welcoming interns for our 6-month program. Share your details and portfolio or GitHub profile to apply."
          />

          <div className="mt-12 space-y-5">
            {openRolesData.map((role) => (
              <GlassCard key={role.id} className="p-6 sm:p-7">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="space-y-3 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="blue">{role.department}</Badge>
                      <Badge variant="cyan">{role.type}</Badge>
                      <span className="inline-flex items-center gap-1 text-xs text-ink-500">
                        <MapPin className="h-3.5 w-3.5" /> {role.location}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-ink-900">{role.title}</h3>
                    <p className="text-sm text-ink-600 leading-relaxed">{role.summary}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs text-ink-600">
                      <div>
                        <p className="font-semibold text-ink-900 mb-1.5">Key Responsibilities</p>
                        <ul className="space-y-1 list-disc list-inside">
                          {role.responsibilities.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-ink-900 mb-1.5">What We Look For</p>
                        <ul className="space-y-1 list-disc list-inside">
                          {role.requirements.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <Button
                      variant="primary"
                      type="button"
                      onClick={() => openModal(role)}
                      iconRight={<ArrowRight className="h-4 w-4" />}
                    >
                      Apply Now
                    </Button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Application Modal */}
      <Modal
        isOpen={Boolean(selectedRole)}
        onClose={() => setSelectedRole(null)}
        title={selectedRole ? `Apply: ${selectedRole.title}` : 'Apply'}
      >
        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-bronze-50 border border-bronze-200 text-[#8C6310]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h4 className="font-heading text-xl font-bold text-ink-900">Application Recorded</h4>
            <p className="text-sm text-ink-600 max-w-md mx-auto">
              Thank you for your interest in ATOM AI TECH! You can also email your CV
              or portfolio directly to{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-[#8C6310] underline">
                {siteConfig.contact.email}
              </a>
              .
            </p>
            <Button variant="primary" onClick={() => setSelectedRole(null)}>
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleApplySubmit} className="space-y-4" noValidate>
            <div className="flex items-center gap-2 rounded-xl bg-alabaster-100 border border-alabaster-300 px-4 py-2.5 text-xs text-ink-600">
              <Briefcase className="h-4 w-4 text-[#8C6310]" />
              <span>
                Role: <strong className="text-ink-900">{selectedRole?.title}</strong> ({selectedRole?.location})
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
                placeholder="Tell us about what you enjoy building and relevant projects..."
                className={inputBaseClass}
              />
            </FormField>

            {formError && <p className="text-xs text-rose-400">{formError}</p>}

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="ghost" type="button" onClick={() => setSelectedRole(null)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" iconRight={<ArrowRight className="h-4 w-4" />}>
                Submit Application
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}
