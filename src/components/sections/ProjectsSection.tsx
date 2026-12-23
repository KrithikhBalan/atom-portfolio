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
    <section id="projects" className="relative py-28 sm:py-36 bg-transparent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="03 · FEATURED PROJECTS"
            title="Capability Showcase &"
            highlight="Sample Blueprints"
            description="Sample architectures crafted to demonstrate engineering depth across web, mobile, enterprise software, and UI/UX design."
          />
          <Button variant="secondary" to="/projects" iconRight={<ArrowRight className="h-4 w-4" />}>
            All Projects
          </Button>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-14 space-y-8"
        >
          {projectsData.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={project.slug}
                variants={fadeUp}
                className="rounded-3xl border border-[#F5C451]/22 bg-[#0A0805]/74 p-6 sm:p-8 shadow-glass hover:border-[#F5C451]/55 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className={`lg:col-span-5 ${!isEven ? 'lg:order-2' : ''}`}>
                    <DeviceMockup
                      type={project.deviceType}
                      accent={project.accentColor}
                      label={project.title}
                      imageUrl={project.imageUrl}
                    />
                  </div>

                  <div className={`lg:col-span-7 space-y-4 ${!isEven ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-heading text-xs font-bold text-[#F5C451]">
                        0{idx + 1}
                      </span>
                      <Badge variant="blue">{project.category}</Badge>
                      {project.isSample && (
                        <Badge variant="sample">{project.sampleLabel}</Badge>
                      )}
                    </div>

                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-silver-200 leading-relaxed">
                      {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-silver-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F5C451] hover:text-white transition-colors"
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
