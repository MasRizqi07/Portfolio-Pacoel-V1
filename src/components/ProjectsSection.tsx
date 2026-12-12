import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Layers3 } from "lucide-react";
import type { PortfolioProject, SiteSettings } from "@/features/portfolio-content/content-types";

interface ProjectsSectionProps {
  settings: SiteSettings;
  projects: PortfolioProject[];
}

const ProjectsSection = ({ settings, projects }: ProjectsSectionProps) => {
  return (
    <section id="projects" className="section-padding">
      <div className="container-narrow">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="eyebrow"><span className="size-1.5 rounded-full bg-primary" /> Selected work</p>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="section-title max-w-2xl">{settings.projectsHeading}</h2>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground md:pb-1">
              {settings.projectsDescription}
            </p>
          </div>
        </motion.div>

        {projects.length > 0 ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="project-card glass-card glow-hover group overflow-hidden"
              >
                <div className="project-visual relative overflow-hidden bg-gradient-to-br from-primary/20 via-primary/5 to-transparent">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt ?? ""}
                      width={1200}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover"
                    />
                  ) : (
                    <div aria-hidden="true" className="absolute inset-0 grid place-items-center overflow-hidden">
                      <div className="absolute size-64 rounded-full border border-primary/15" />
                      <div className="absolute size-44 rounded-full border border-primary/10" />
                      <div className="relative max-w-[80%] text-center">
                        <Layers3 className="mx-auto mb-4 text-primary/80" size={32} />
                        <p className="font-display text-lg font-semibold tracking-wide text-foreground/90">{project.title}</p>
                        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Verified project</p>
                      </div>
                    </div>
                  )}
                  <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.18em] text-foreground/55">
                    PROJECT {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="space-y-4 p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">{project.category}</span>
                    <span className="font-mono text-[10px] text-muted-foreground/60">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">{project.title}</h3>
                  <p className="min-h-[4.5rem] text-sm leading-6 text-muted-foreground">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
                    {project.technologies.map((technology) => (
                      <span key={technology} className="rounded-full bg-muted/80 px-2.5 py-1.5 text-[10px] font-medium text-muted-foreground">
                        {technology}
                      </span>
                    ))}
                  </div>
                  {(project.repositoryUrl || project.websiteUrl || project.adminPreviewUrl) && (
                    <div className="flex flex-wrap gap-x-5 gap-y-3 border-t border-border/70 pt-4">
                      {project.repositoryUrl && (
                        <a
                          href={project.repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} source repository`}
                          className="inline-flex min-h-9 items-center gap-2 text-xs font-medium text-foreground transition-colors hover:text-primary"
                        >
                          <Github size={15} /> Source repository <ArrowUpRight size={13} />
                        </a>
                      )}
                      {project.websiteUrl && (
                        <a
                          href={project.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} public website`}
                          className="inline-flex min-h-9 items-center gap-2 text-xs font-medium text-foreground transition-colors hover:text-primary"
                        >
                          <ExternalLink size={15} /> Public website <ArrowUpRight size={13} />
                        </a>
                      )}
                      {project.adminPreviewUrl && (
                        <a
                          href={project.adminPreviewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} admin preview (sign-in required)`}
                          className="inline-flex min-h-9 items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                          <ExternalLink size={15} /> Admin preview (sign-in required) <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <p className="mt-10 rounded-2xl border border-border/70 bg-background/30 p-6 text-sm text-muted-foreground" role="status">
            No projects are currently published.
          </p>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
