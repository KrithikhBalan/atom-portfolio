import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { CTABanner } from '@/components/ui/CTABanner';
import { getServiceBySlug, servicesData } from '@/data/services';
import { serviceIconMap } from '@/components/sections/ServicesSection';
import { fadeUp, defaultViewport } from '@/lib/animations';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center pt-28">
        <SEO title="Service Not Found" />
        <h1 className="font-heading text-3xl font-bold text-white">Service Not Found</h1>
        <p className="mt-3 text-silver-300 max-w-md">
          The service you are looking for could not be found. Browse our complete list of capabilities below.
        </p>
        <div className="mt-6">
          <Button to="/services" iconLeft={<ArrowLeft className="h-4 w-4" />}>
            Back to Services
          </Button>
        </div>
      </section>
    );
  }

  const Icon = serviceIconMap[service.iconName];
  const related = servicesData.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <SEO
        title={service.title}
        path={`/services/${service.slug}`}
        description={service.shortDescription}
      />

      <PageHero
        eyebrow={service.category.toUpperCase()}
        title={service.title}
        description={service.fullDescription}
        breadcrumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]}
      >
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="white" to="/contact" iconRight={<ArrowRight className="h-4 w-4" />}>
            Request This Service
          </Button>
          <Button variant="secondary" to="/services" iconLeft={<ArrowLeft className="h-4 w-4" />}>
            All Services
          </Button>
        </div>
      </PageHero>

      <section className="py-20 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Deliverables + Tech Used */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="lg:col-span-7"
            >
              <GlassCard hoverGlow={false} className="p-7 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D99B26]/20 border border-[#F5C451]/40 text-[#F5C451]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-white">Key Deliverables</h2>
                </div>
                <ul className="space-y-3.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-silver-200">
                      <CheckCircle2 className="h-5 w-5 text-[#F5C451] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="lg:col-span-5"
            >
              <GlassCard hoverGlow={false} className="p-7 h-full flex flex-col justify-between">
                <div>
                  <h2 className="font-heading text-2xl font-bold text-white mb-4">
                    Tools &amp; Stack Used
                  </h2>
                  <p className="text-sm text-silver-300 mb-5">
                    Proven technologies and design workflows applied in our {service.title.toLowerCase()} engagements:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.techUsed.map((t) => (
                      <Badge key={t} variant="cyan" className="text-xs px-3.5 py-1.5">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="mt-8 pt-5 border-t border-white/10">
                  <p className="text-xs text-silver-400">
                    Looking for a tailored scope? Share your project goals via our contact form.
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* Process */}
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-8">
              How We Deliver {service.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((p, idx) => (
                <GlassCard key={p.step} className="p-6">
                  <span className="font-heading text-xs font-bold uppercase tracking-widest text-[#F5C451]">
                    Step 0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-white">{p.step}</h3>
                  <p className="mt-2 text-sm text-silver-300 leading-relaxed">{p.detail}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="max-w-3xl">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-6">
              Frequently Asked Questions
            </h2>
            <Accordion items={service.faqs} />
          </div>

          {/* Related Services */}
          <div className="pt-4 border-t border-white/10">
            <h2 className="font-heading text-xl font-bold text-white mb-6">Related Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((r) => (
                <Link key={r.slug} to={`/services/${r.slug}`} className="group block">
                  <GlassCard className="p-5 h-full">
                    <h3 className="font-heading text-base font-semibold text-white group-hover:text-[#F5C451] transition-colors">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-xs text-silver-300 line-clamp-2">{r.shortDescription}</p>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to start your"
        highlight={service.title}
        description="Reach out to discuss your project requirements, timeline, and goals."
        primaryLabel="Start a Conversation"
        primaryTo="/contact"
      />
    </>
  );
}
