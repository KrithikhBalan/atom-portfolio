import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock, Search } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { CTABanner } from '@/components/ui/CTABanner';
import { insightsData } from '@/data/insights';
import { fadeUp } from '@/lib/animations';

const insightCategories = [
  { id: 'All', label: 'All Topics' },
  { id: 'Web Development', label: 'Web Development' },
  { id: 'UI/UX Design', label: 'UI/UX Design' },
  { id: 'Mobile Engineering', label: 'Mobile Engineering' },
  { id: 'AI in Business', label: 'AI in Business' },
];

export function InsightsPage() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = insightsData.filter((article) => {
    const matchesCat = category === 'All' || article.category === category;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.excerpt.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <>
      <SEO
        title="Insights & Blog"
        path="/insights"
        description="Articles and perspectives from AUTUMN AI TECH on web development, UI/UX design systems, mobile apps, and practical AI integration."
      />

      <PageHero
        eyebrow="INSIGHTS & UPDATES"
        title="Notes on Software,"
        highlight="Design & Strategy"
        description="Original perspectives on building reliable digital products, crafting intuitive interfaces, and adopting practical technology."
        breadcrumbs={[{ label: 'Insights' }]}
      >
        <div className="space-y-5">
          <div className="relative max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search insight articles"
              className="w-full rounded-full bg-white border border-alabaster-300 pl-11 pr-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-500 focus:outline-none focus:border-[#8C6310]"
            />
          </div>

          <Tabs
            tabs={insightCategories}
            activeTab={category}
            onChange={setCategory}
            layoutId="insights-filter-tabs"
          />
        </div>
      </PageHero>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-alabaster-300 bg-alabaster-100 p-12 text-center">
              <p className="font-heading text-lg font-semibold text-ink-900">No matching articles</p>
              <p className="mt-2 text-sm text-ink-500">
                Try clearing your search term or switching categories.
              </p>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((article) => (
                <motion.div key={article.slug} layout variants={fadeUp} initial="hidden" animate="visible">
                  <Link to={`/insights/${article.slug}`} className="group block h-full">
                    <GlassCard className="h-full flex flex-col justify-between p-7">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <Badge variant="blue">{article.category}</Badge>
                          <span className="inline-flex items-center gap-1 text-xs text-ink-500">
                            <Clock className="h-3.5 w-3.5" /> {article.readTime}
                          </span>
                        </div>
                        <h2 className="font-heading text-xl sm:text-2xl font-semibold text-ink-900 group-hover:text-[#8C6310] transition-colors">
                          {article.title}
                        </h2>
                        <p className="mt-3 text-sm text-ink-600 leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-alabaster-300 flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 text-ink-500">
                          <Calendar className="h-3.5 w-3.5" /> {article.publishedDate}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#8C6310]">
                          Read Article <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </GlassCard>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <CTABanner
        title="Want to apply these ideas"
        highlight="to your product?"
        description="Get in touch with AUTUMN AI TECH to discuss your upcoming web, mobile, or software initiative."
        primaryLabel="Get in Touch"
        primaryTo="/contact"
      />
    </>
  );
}
