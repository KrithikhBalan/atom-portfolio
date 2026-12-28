import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { DeviceMockup } from '@/components/ui/DeviceMockup';
import { Button } from '@/components/ui/Button';
import { projectsData } from '@/data/projects';
import { fadeUp, staggerContainer, defaultViewport } from '@/lib/animations';

export function ProjectsSection() {
  return (
    <section id="projects" className="relative bg-white py-20 sm:py-28 border-b border-alabaster-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="FEATURED WORK"
            title="Reference Blueprints &"
            highlight="Sample Projects"
            description="Representative architectures showcasing our design and engineering standards across web apps, mobile platforms, enterprise software, and UI/UX."
          />
          <Button variant="secondary" to="/projects" iconRight={<ArrowRight className="h-4 w-4" />}>
            View All Projects
          </Button>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {projectsData.map((project) => (
            <motion.div key={project.slug} variants={fadeUp} className="h-full">
              <div className="flex flex-col h-full rounded-2xl card-corporate card-corporate-hover overflow-hidden">
                <div className="bg-alabaster-100 border-b border-alabaster-300 p-6 sm:p-8">
                  <DeviceMockup
                    type={project.deviceType}
                    accent={project.accentColor}
                    label={project.title}
                    imageUrl={project.imageUrl}
                  />
                </div>

                <div className="flex flex-col justify-between flex-1 p-6 sm:p-7 space-y-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <Badge variant="blue">{project.category}</Badge>
                      {project.isSample && (
                        <Badge variant="sample">{project.sampleLabel}</Badge>
                      )}
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-ink-900">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-alabaster-200">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-alabaster-100 border border-alabaster-300 px-2.5 py-1 text-[11px] font-medium text-ink-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-ink-950 transition-colors"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
