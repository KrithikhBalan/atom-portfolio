import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, Clock } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CTABanner } from '@/components/ui/CTABanner';
import { getInsightBySlug, insightsData } from '@/data/insights';

export function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getInsightBySlug(slug) : undefined;

  if (!article) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center pt-28">
        <SEO title="Article Not Found" />
        <h1 className="font-heading text-3xl font-bold text-white">Article Not Found</h1>
        <p className="mt-3 text-silver-300">Browse all engineering and design articles.</p>
        <div className="mt-6">
          <Button to="/insights" iconLeft={<ArrowLeft className="h-4 w-4" />}>
            Back to Insights
          </Button>
        </div>
      </section>
    );
  }

  const more = insightsData.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <SEO title={article.title} path={`/insights/${article.slug}`} description={article.excerpt} />

      <PageHero
        eyebrow={article.category.toUpperCase()}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[{ label: 'Insights', to: '/insights' }, { label: article.category }]}
      >
        <div className="flex flex-wrap items-center gap-4 text-xs text-silver-300">
          <Badge variant="blue">{article.category}</Badge>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#F5C451]" /> {article.publishedDate}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#F5C451]" /> {article.readTime}
          </span>
        </div>
      </PageHero>

      <article className="py-20 bg-transparent">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-5 text-base sm:text-[17px] text-silver-200 leading-relaxed">
            {article.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <GlassCard hoverGlow={false} className="p-7">
            <h2 className="font-heading text-xl font-semibold text-white mb-4">Key Takeaways</h2>
            <ul className="space-y-3">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-silver-200">
                  <CheckCircle2 className="h-4 w-4 text-[#F5C451] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <div className="pt-4">
            <Button variant="secondary" to="/insights" iconLeft={<ArrowLeft className="h-4 w-4" />}>
              Back to All Insights
            </Button>
          </div>

          {/* More articles */}
          <div className="pt-8 border-t border-white/10">
            <h2 className="font-heading text-xl font-bold text-white mb-5">More Perspectives</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {more.map((m) => (
                <Link key={m.slug} to={`/insights/${m.slug}`} className="group block">
                  <GlassCard className="p-5 h-full">
                    <Badge variant="blue" className="mb-2.5">{m.category}</Badge>
                    <h3 className="font-heading text-base font-semibold text-white group-hover:text-[#F5C451] transition-colors">
                      {m.title}
                    </h3>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CTABanner
        title="Have a software challenge"
        highlight="to solve?"
        description="Let us collaborate on building a reliable, modern solution for your business."
        primaryLabel="Contact Us"
        primaryTo="/contact"
      />
    </>
  );
}
