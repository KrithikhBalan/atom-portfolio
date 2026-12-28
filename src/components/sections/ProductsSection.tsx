import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { DeviceMockup } from '@/components/ui/DeviceMockup';
import { Button } from '@/components/ui/Button';
import { productsData } from '@/data/products';
import { fadeUp, staggerContainer, defaultViewport } from '@/lib/animations';

export function ProductsSection() {
  return (
    <section id="products" className="relative bg-alabaster-100 py-20 sm:py-28 border-b border-alabaster-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="PRODUCTS & PLATFORMS"
            title="Modular Foundations Ready to"
            highlight="Accelerate Launch"
            description="Customizable web applications, mobile companions, and workflow tools engineered for faster deployment."
          />
          <Button variant="secondary" to="/products" iconRight={<ArrowRight className="h-4 w-4" />}>
            Explore Products
          </Button>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {productsData.map((product) => (
            <motion.div key={product.slug} variants={fadeUp}>
              <GlassCard className="h-full p-6 sm:p-7">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center h-full">
                  <div className="sm:col-span-5 rounded-xl bg-alabaster-100 p-3 border border-alabaster-200">
                    <DeviceMockup
                      type={product.deviceType}
                      accent={product.accentColor}
                      label={product.title}
                    />
                  </div>
                  <div className="sm:col-span-7 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <Badge variant="blue">{product.category}</Badge>
                        <Badge variant="neutral">{product.statusLabel}</Badge>
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-ink-900">
                        {product.title}
                      </h3>
                      <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                        {product.shortDescription}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {product.keyFeatures.slice(0, 2).map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs text-ink-700">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#8C6310] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-3 border-t border-alabaster-200">
                      <Link
                        to={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6310] hover:text-ink-950 transition-colors"
                      >
                        <span>View Product Details</span>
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
  );
}
