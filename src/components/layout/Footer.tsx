import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Modal } from '@/components/ui/Modal';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { siteConfig } from '@/config/site';
import { servicesData } from '@/data/services';
import { industriesData } from '@/data/industries';
import { scrollToSection } from '@/lib/scroll';

interface FooterProps {
  onOpenService?: (slug: string) => void;
}

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
        </svg>
      );
    case 'X':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    default:
      return null;
  }
}

export function Footer({ onOpenService }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const handleServiceClick = (slug: string) => {
    scrollToSection('services');
    onOpenService?.(slug);
  };

  return (
    <footer className="relative bg-obsidian-900 text-silver-200 border-t border-white/10 pt-14 pb-9">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-white border border-[#E4E4E7] shadow-card px-6 py-4">
          <div className="inline-flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-3 text-sm sm:text-base font-semibold text-[#0A0A0C] hover:text-[#18181B] transition-colors"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0A0A0C] text-[#0A0A0C]">
                <Mail className="h-4 w-4" />
              </span>
              <span>{siteConfig.contact.email}</span>
            </a>
            <CopyEmailButton value={siteConfig.contact.email} />
          </div>

          <div className="inline-flex items-center gap-3 text-sm sm:text-base font-semibold text-[#0A0A0C]">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0A0A0C] text-[#0A0A0C]">
              <Phone className="h-4 w-4" />
            </span>
            <span>{siteConfig.contact.phone}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => scrollToSection('hero')}
              aria-label="Scroll to top"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-lg"
            >
              <Logo tone="light" />
            </button>
            <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {siteConfig.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#A1A1AA] hover:border-[#18181B] hover:text-[#A1A1AA] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B]"
                >
                  <SocialIcon name={s.name} />
                </a>
              ))}
            </div>

            <div className="pt-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E4E4E7] mb-2">
                Updates &amp; Insights
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 rounded-lg border border-[#D4D4D8]/40 bg-[#D4D4D8]/10 px-3.5 py-2.5 text-xs text-[#F4F4F5]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Thank you! You are subscribed for company updates.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-1.5" noValidate>
                  <div className="flex gap-2">
                    <label htmlFor="footer-newsletter" className="sr-only">
                      Email address for updates
                    </label>
                    <input
                      id="footer-newsletter"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Work email address"
                      className="w-full rounded-lg bg-white/[0.06] border border-white/15 px-3.5 py-2 text-xs text-white placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#EA580C]"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#F97316] transition-colors"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {error && <p className="text-[11px] text-rose-400">{error}</p>}
                </form>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Sections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              {siteConfig.navLinks.map((link) => (
                <li key={link.to}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.to)}
                    className="hover:text-[#E4E4E7] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Services ({servicesData.length})
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A1A1AA]">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() => handleServiceClick(service.slug)}
                    className="text-left hover:text-[#E4E4E7] transition-colors"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries & Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white mb-4">
                Industries
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#A1A1AA]">
                {industriesData.slice(0, 6).map((ind) => (
                  <li key={ind.id} className="text-left">
                    <button
                      type="button"
                      onClick={() => scrollToSection('industries')}
                      className="text-left hover:text-white transition-colors"
                    >
                      {ind.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white mb-3">
                Contact
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#A1A1AA]">
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 text-[#E4E4E7] shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[#E4E4E7] shrink-0 mt-0.5" />
                  <span>{siteConfig.contact.phone}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#E4E4E7] shrink-0 mt-0.5" />
                  <span>{siteConfig.contact.address}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-[#A1A1AA]">
          <p>{siteConfig.copyright}</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Inline Legal Modal (zero page jump!) */}
      <Modal
        isOpen={legalModal !== null}
        onClose={() => setLegalModal(null)}
        title={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
      >
        {legalModal === 'privacy' ? (
          <div className="space-y-4 text-sm text-ink-600 leading-relaxed">
            <p className="text-xs text-ink-500">Last updated: 2026</p>
            <div>
              <h4 className="font-heading text-base font-semibold text-ink-900 mb-1">
                1. Information We Collect
              </h4>
              <p>
                When you submit a contact inquiry, career application, or newsletter sign-up,
                we collect only the details you voluntarily provide (name, email, phone, and
                project/application notes).
              </p>
            </div>
            <div>
              <h4 className="font-heading text-base font-semibold text-ink-900 mb-1">
                2. How We Use Information
              </h4>
              <p>
                Submitted information is used strictly to respond to your inquiry, review
                career applications, or share requested updates. We never sell or rent data.
              </p>
            </div>
            <div>
              <h4 className="font-heading text-base font-semibold text-ink-900 mb-1">
                3. Data Retention &amp; Contact
              </h4>
              <p>
                Request deletion or updates anytime at{' '}
                <a href={`mailto:${siteConfig.contact.email}`} className="text-[#0A0A0C] underline">
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-sm text-ink-600 leading-relaxed">
            <p className="text-xs text-ink-500">Last updated: 2026</p>
            <div>
              <h4 className="font-heading text-base font-semibold text-ink-900 mb-1">
                1. Website Content
              </h4>
              <p>
                All brand assets, copy, and visual layouts on this website belong to DOVA TECHNOLOGY
                unless otherwise noted.
              </p>
            </div>
            <div>
              <h4 className="font-heading text-base font-semibold text-ink-900 mb-1">
                2. Project Engagements
              </h4>
              <p>
                Any software, website, mobile app, or brochure engagement is governed by a written
                proposal defining deliverables, timelines, and IP ownership.
              </p>
            </div>
            <div>
              <h4 className="font-heading text-base font-semibold text-ink-900 mb-1">
                3. Contact
              </h4>
              <p>
                Questions regarding these terms may be sent to{' '}
                <a href={`mailto:${siteConfig.contact.email}`} className="text-[#0A0A0C] underline">
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </div>
          </div>
        )}
      </Modal>
    </footer>
  );
}
