import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';

export function TermsPage() {
  return (
    <>
      <SEO
        title="Terms of Service"
        path="/terms"
        description="Terms of Service for AUTUMN AI TECH."
      />

      <PageHero
        eyebrow="LEGAL"
        title="Terms of"
        highlight="Service"
        description="Standard terms governing the use of the AUTUMN AI TECH website."
        breadcrumbs={[{ label: 'Terms of Service' }]}
      />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <GlassCard hoverGlow={false} className="p-7 sm:p-10 space-y-6 text-sm sm:text-base text-ink-600 leading-relaxed">
            <p className="text-xs text-ink-500">Last updated: 2026</p>
            <div>
              <h2 className="font-heading text-xl font-semibold text-ink-900 mb-2">
                1. Website Content
              </h2>
              <p>
                All brand assets, text, UI previews, and sample architectural blueprints on this
                website belong to AUTUMN AI TECH unless otherwise noted. Sample
                projects are provided purely to illustrate technical capabilities.
              </p>
            </div>
            <div>
              <h2 className="font-heading text-xl font-semibold text-ink-900 mb-2">
                2. Project Engagements
              </h2>
              <p>
                Any software development, design, or consulting engagement is governed by a separate
                written proposal and service agreement defining deliverables, timelines, and
                intellectual property terms.
              </p>
            </div>
            <div>
              <h2 className="font-heading text-xl font-semibold text-ink-900 mb-2">
                3. Contact
              </h2>
              <p>
                Questions regarding these terms may be sent to{' '}
                <a href="mailto:contact@autumnaitech.com" className="text-[#8C6310] underline">
                  contact@autumnaitech.com
                </a>
                .
              </p>
            </div>
          </GlassCard>
        </div>
      </section>
    </>
  );
}
