import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { insightsData } from '@/data/insights';
import { fadeUp, staggerContainer, defaultViewport } from '@/lib/animations';

export function InsightsSection() {
  return (
    <section id="insights" className="relative bg-white py-20 sm:py-28 border-b border-alabaster-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="INSIGHTS & PERSPECTIVES"
            title="Engineering & Design"
            highlight="Articles"
            description="Practical perspectives on modern web architecture, UI/UX design systems, mobile development, and thoughtful AI adoption."
          />
          <Button variant="secondary" to="/insights" iconRight={<ArrowRight className="h-4 w-4" />}>
            All Insights
          </Button>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {insightsData.slice(0, 3).map((article) => (
            <motion.div key={article.slug} variants={fadeUp}>
              <Link to={`/insights/${article.slug}`} className="group block h-full">
                <GlassCard className="h-full flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <Badge variant="blue">{article.category}</Badge>
                      <span className="inline-flex items-center gap-1 text-[11px] text-ink-500">
                        <Clock className="h-3 w-3" /> {article.readTime}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-semibold text-ink-900 group-hover:text-[#1D4ED8] transition-colors leading-snug">
                      {article.title}
                    </h3>

                    <p className="mt-3 text-sm text-ink-600 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-alabaster-200 pt-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-ink-500">
                      <Calendar className="h-3.5 w-3.5" /> {article.publishedDate}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8]">
                      Read Article <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
