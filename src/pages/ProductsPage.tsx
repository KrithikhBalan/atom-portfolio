import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { DeviceMockup } from '@/components/ui/DeviceMockup';
import { CTABanner } from '@/components/ui/CTABanner';
import { productsData } from '@/data/products';
import { fadeUp } from '@/lib/animations';

const productCategories = [
  { id: 'All', label: 'All Platforms' },
  { id: 'Web Apps', label: 'Web Apps' },
  { id: 'Mobile Apps', label: 'Mobile Apps' },
  { id: 'Software Products', label: 'Software Products' },
  { id: 'Digital Platforms', label: 'Digital Platforms' },
];

export function ProductsPage() {
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All'
      ? productsData
      : productsData.filter((p) => p.category === filter);

  return (
    <>
      <SEO
        title="Products & Platforms"
        path="/products"
        description="Explore modular web apps, mobile apps, software products, and digital platform foundations built by Smart Intelligent Solution."
      />

      <PageHero
        eyebrow="PRODUCTS & DIGITAL PLATFORMS"
        title="Modular Software Foundations"
        highlight="Ready to Adapt"
        description="Accelerate your digital launch with customizable platform blueprints across web applications, mobile companions, and automation tools."
        breadcrumbs={[{ label: 'Products' }]}
      >
        <Tabs
          tabs={productCategories}
          activeTab={filter}
          onChange={setFilter}
          layoutId="products-filter-tabs"
        />
      </PageHero>

      <section className="py-20 sm:py-24 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {filtered.map((product) => (
              <motion.div key={product.slug} layout variants={fadeUp} initial="hidden" animate="visible">
                <GlassCard className="h-full p-6 sm:p-7">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center h-full">
                    <div className="sm:col-span-5">
                      <DeviceMockup
                        type={product.deviceType}
                        accent={product.accentColor}
                        label={product.title}
                      />
                    </div>
                    <div className="sm:col-span-7 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="cyan">{product.category}</Badge>
                          <Badge variant="neutral">{product.statusLabel}</Badge>
                        </div>
                        <h2 className="font-heading text-xl font-semibold text-white">
                          {product.title}
                        </h2>
                        <p className="mt-2 text-sm text-silver-300 leading-relaxed">
                          {product.shortDescription}
                        </p>
                        <ul className="mt-3 space-y-1.5">
                          {product.keyFeatures.slice(0, 3).map((feat) => (
                            <li key={feat} className="flex items-start gap-2 text-xs text-silver-200">
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#F5C451] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-5 pt-3 border-t border-white/10">
                        <Link
                          to={`/products/${product.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C451] hover:text-white transition-colors"
                        >
                          <span>Explore Platform</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTABanner
        title="Want to tailor a platform"
        highlight="to your business?"
        description="Every product architecture can be customized with your branding, workflows, and third-party integrations."
        primaryLabel="Request a Demo"
        primaryTo="/contact"
      />
    </>
  );
}
