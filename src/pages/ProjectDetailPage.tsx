import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DeviceMockup } from '@/components/ui/DeviceMockup';
import { CTABanner } from '@/components/ui/CTABanner';
import { getProjectBySlug } from '@/data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center pt-28">
        <SEO title="Project Not Found" />
        <h1 className="font-heading text-3xl font-bold text-white">Project Not Found</h1>
        <p className="mt-3 text-silver-300">Explore our sample projects and capability blueprints.</p>
        <div className="mt-6">
          <Button to="/projects" iconLeft={<ArrowLeft className="h-4 w-4" />}>
            Back to Projects
          </Button>
        </div>
      </section>
    );
  }

  return (
    <>
      <SEO title={project.title} path={`/projects/${project.slug}`} description={project.shortDescription} />

      <PageHero
        eyebrow={project.category.toUpperCase()}
        title={project.title}
        description={project.shortDescription}
        breadcrumbs={[{ label: 'Projects', to: '/projects' }, { label: project.title }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          {project.isSample && <Badge variant="sample">{project.sampleLabel}</Badge>}
          <Button variant="secondary" size="sm" to="/projects" iconLeft={<ArrowLeft className="h-4 w-4" />}>
            All Projects
          </Button>
        </div>
      </PageHero>

      <section className="py-20 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {project.isSample && (
            <div className="flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs sm:text-sm text-amber-100">
              <Info className="h-5 w-5 shrink-0 text-amber-300 mt-0.5" />
              <p>
                <strong>Sample Project Notice:</strong> This is a placeholder capability blueprint
                representing the architecture, UX quality, and engineering standards Smart
                Intelligent Solution delivers—with no invented client metrics.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <DeviceMockup
                type={project.deviceType}
                accent={project.accentColor}
                label={project.title}
                imageUrl={project.imageUrl}
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                Architecture Overview
              </h2>
              <p className="text-sm sm:text-base text-silver-300 leading-relaxed">
                {project.overview}
              </p>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-silver-400 mb-3">
                  Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="cyan" className="px-3.5 py-1.5 text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard hoverGlow={false} className="p-7">
              <h3 className="font-heading text-xl font-semibold text-white mb-4">Project Scope</h3>
              <ul className="space-y-3">
                {project.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-silver-200">
                    <CheckCircle2 className="h-4 w-4 text-[#F5C451] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard hoverGlow={false} className="p-7">
              <h3 className="font-heading text-xl font-semibold text-white mb-4">
                Capabilities Demonstrated
              </h3>
              <ul className="space-y-3">
                {project.capabilitiesDemonstrated.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-sm text-silver-200">
                    <CheckCircle2 className="h-4 w-4 text-[#D99B26] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>

          <div className="flex justify-center pt-4">
            <Button variant="white" size="lg" to="/contact" iconRight={<ArrowRight className="h-4 w-4" />}>
              Build Something Similar
            </Button>
          </div>
        </div>
      </section>

      <CTABanner
        title="Ready to bring your"
        highlight="product idea to life?"
        description="Contact us to map out a tailored roadmap and build schedule."
        primaryLabel="Contact Us"
        primaryTo="/contact"
      />
    </>
  );
}
