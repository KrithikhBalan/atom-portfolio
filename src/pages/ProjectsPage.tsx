import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/ui/SEO';
import { PageHero } from '@/components/ui/PageHero';
import { GlassCard } from '@/components/ui/GlassCard';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { DeviceMockup } from '@/components/ui/DeviceMockup';
import { CTABanner } from '@/components/ui/CTABanner';
import { projectsData } from '@/data/projects';
import { fadeUp } from '@/lib/animations';

const projectCategories = [
  { id: 'All', label: 'All Work' },
  { id: 'Web Applications', label: 'Web Applications' },
  { id: 'Mobile Apps', label: 'Mobile Apps' },
  { id: 'Enterprise Software', label: 'Enterprise Software' },
  { id: 'UI/UX & Branding', label: 'UI/UX & Branding' },
];

export function ProjectsPage() {
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  return (
    <>
      <SEO
        title="Projects"
        path="/projects"
        description="Sample digital blueprints and capability showcases from Smart Intelligent Solution across web apps, mobile apps, enterprise software, and UI/UX design."
      />

      <PageHero
        eyebrow="PROJECTS & BLUEPRINTS"
        title="Sample Architectures &"
        highlight="Capability Showcases"
        description="Explore clearly labeled sample project blueprints illustrating how we design and build modern web, mobile, and software experiences."
        breadcrumbs={[{ label: 'Projects' }]}
      >
        <Tabs
          tabs={projectCategories}
          activeTab={filter}
          onChange={setFilter}
          layoutId="projects-filter-tabs"
        />
      </PageHero>

      <section className="py-20 sm:py-24 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {filtered.map((project) => (
              <motion.div key={project.slug} layout variants={fadeUp} initial="hidden" animate="visible">
                <GlassCard className="h-full flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="mb-5">
                      <DeviceMockup
                        type={project.deviceType}
                        accent={project.accentColor}
                        label={project.title}
                        imageUrl={project.imageUrl}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="blue">{project.category}</Badge>
                      {project.isSample && <Badge variant="sample">{project.sampleLabel}</Badge>}
                    </div>
                    <h2 className="font-heading text-xl font-semibold text-white">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm text-silver-300 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-white/[0.05] px-2.5 py-1 text-[11px] text-silver-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C451] hover:text-white transition-colors"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTABanner
        title="Have a custom project"
        highlight="in mind?"
        description="We can turn a tailored blueprint like these into a production platform designed specifically for your business."
        primaryLabel="Start Your Project"
        primaryTo="/contact"
      />
    </>
  );
}
