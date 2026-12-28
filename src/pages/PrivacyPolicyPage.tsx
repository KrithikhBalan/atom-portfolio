import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';

export function PrivacyPolicyPage() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        path="/privacy-policy"
        description="Privacy Policy for Smart Intelligent Solution."
      />

      <PageHero
        eyebrow="LEGAL"
        title="Privacy"
        highlight="Policy"
        description="How Smart Intelligent Solution handles inquiry details and website visitor data."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="py-20 bg-transparent">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <GlassCard hoverGlow={false} className="p-7 sm:p-10 space-y-6 text-sm sm:text-base text-silver-300 leading-relaxed">
            <p className="text-xs text-silver-400">Last updated: 2026</p>
            <div>
              <h2 className="font-heading text-xl font-semibold text-white mb-2">
                1. Information We Collect
              </h2>
              <p>
                When you submit a contact inquiry, career application, or newsletter sign-up on
                Smart Intelligent Solution, we collect only the information you voluntarily provide
                (such as your name, email address, phone number, and project details).
              </p>
            </div>
            <div>
              <h2 className="font-heading text-xl font-semibold text-white mb-2">
                2. How We Use Information
              </h2>
              <p>
                Submitted information is used solely to respond to your inquiry, prepare project
                proposals, review job applications, or share requested updates. We never sell or
                rent your personal data to third parties.
              </p>
            </div>
            <div>
              <h2 className="font-heading text-xl font-semibold text-white mb-2">
                3. Data Retention &amp; Contact
              </h2>
              <p>
                You may request deletion or correction of your contact details at any time by
                emailing{' '}
                <a href="mailto:contact@smartintelligentsolution.com" className="text-[#F5C451] underline">
                  contact@smartintelligentsolution.com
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
