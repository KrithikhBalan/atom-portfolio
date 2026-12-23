import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DeviceMockup } from '@/components/ui/DeviceMockup';
import { CTABanner } from '@/components/ui/CTABanner';
import { getProductBySlug } from '@/data/products';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center pt-28">
        <SEO title="Product Not Found" />
        <h1 className="font-heading text-3xl font-bold text-white">Product Not Found</h1>
        <p className="mt-3 text-silver-300">Explore our modular software products and platforms.</p>
        <div className="mt-6">
          <Button to="/products" iconLeft={<ArrowLeft className="h-4 w-4" />}>
            Back to Products
          </Button>
        </div>
      </section>
    );
  }

  return (
    <>
      <SEO title={product.title} path={`/products/${product.slug}`} description={product.shortDescription} />

      <PageHero
        eyebrow={product.category.toUpperCase()}
        title={product.title}
        description={product.tagline}
        breadcrumbs={[{ label: 'Products', to: '/products' }, { label: product.title }]}
      >
        <div className="flex flex-wrap gap-4">
          <Button variant="white" to="/contact" iconRight={<ArrowRight className="h-4 w-4" />}>
            Customize This Platform
          </Button>
          <Button variant="secondary" to="/products" iconLeft={<ArrowLeft className="h-4 w-4" />}>
            All Products
          </Button>
        </div>
      </PageHero>

      <section className="py-20 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <DeviceMockup type={product.deviceType} accent={product.accentColor} label={product.title} />
            </div>
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-2">
                <Badge variant="cyan">{product.category}</Badge>
                <Badge variant="neutral">{product.statusLabel}</Badge>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                Platform Overview
              </h2>
              <p className="text-sm sm:text-base text-silver-300 leading-relaxed">
                {product.fullDescription}
              </p>

              <div className="pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-silver-400 mb-3">
                  Ideal For
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.idealFor.map((tag) => (
                    <Badge key={tag} variant="blue">{tag}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard hoverGlow={false} className="p-7">
              <h3 className="font-heading text-xl font-semibold text-white mb-4">Core Capabilities</h3>
              <ul className="space-y-3">
                {product.keyFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-silver-200">
                    <CheckCircle2 className="h-4 w-4 text-[#F5C451] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard hoverGlow={false} className="p-7">
              <h3 className="font-heading text-xl font-semibold text-white mb-4">Technology Foundation</h3>
              <p className="text-sm text-silver-300 mb-4">
                Built with maintainable, modern tools for clean deployment and customization:
              </p>
              <div className="flex flex-wrap gap-2">
                {product.techStack.map((t) => (
                  <Badge key={t} variant="cyan" className="px-3.5 py-1.5 text-xs">
                    {t}
                  </Badge>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <CTABanner
        title="Interested in deploying"
        highlight={product.title}
        description="Get in touch to discuss branding, feature customization, and hosting setup."
        primaryLabel="Contact Us"
        primaryTo="/contact"
      />
    </>
  );
}
