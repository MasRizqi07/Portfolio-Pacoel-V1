import { Link } from "react-router-dom";
import { ExternalLink, Github } from "lucide-react";
import type { PortfolioProject, SiteSettings } from "@/features/portfolio-content/content-types";

interface ProjectsSectionProps {
  settings: SiteSettings;
  projects: PortfolioProject[];
}

const ProjectsSection = ({ settings, projects }: ProjectsSectionProps) => {
  const sorted = [...projects].sort((a, b) => a.order - b.order);
  const featured = sorted.find((project) => project.featured) ?? sorted[0] ?? null;
  const secondary = featured ? sorted.filter((project) => project.slug !== featured.slug) : [];

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-band">
      <div className="monograph-container">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-index">02 / SELECTED SYSTEMS</p>
            <h2 id="projects-heading" className="display-section mt-3 max-w-2xl text-foreground">
              {settings.projectsHeading}
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="max-w-md text-sm text-secondary-foreground md:text-right">
              {settings.projectsDescription}
            </p>
            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-accent underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
            >
              View full systems archive
            </Link>
          </div>
        </div>

        {featured ? (
          <div className="mt-10 space-y-8">
            <article className="overflow-hidden rounded-lg border border-border-strong bg-surface">
              <div className="grid lg:grid-cols-12">
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-muted-foreground">
                      <span className="font-medium text-accent">{featured.category}</span>
                      {featured.year && <span>&middot; {featured.year}</span>}
                      {featured.role && <span>&middot; {featured.role}</span>}
                      {featured.statusLabel && (
                        <span className="rounded-sm border border-border bg-subtle px-2 py-0.5 text-foreground">
                          {featured.statusLabel}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-3xl text-foreground sm:text-4xl">
                      <Link
                        to={`/projects/${featured.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {featured.title}
                      </Link>
                    </h3>

                    <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-secondary-foreground">
                      {featured.description}
                    </p>

                    {featured.architectureSummary && (
                      <div className="mt-6 border-l-2 border-accent pl-4">
                        <p className="font-mono text-xs text-muted-foreground">ARCHITECTURE NOTE</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-secondary-foreground">
                          {featured.architectureSummary}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-8">
                    <div className="flex flex-wrap gap-2 border-t border-border pt-5">
                      {featured.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-sm border border-border bg-subtle px-2.5 py-1 font-mono text-xs text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link to={`/projects/${featured.slug}`} className="btn-primary">
                        Read full case study
                      </Link>
                      {featured.repositoryUrl && (
                        <a
                          href={featured.repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${featured.title} source repository`}
                          className="btn-secondary"
                        >
                          <Github size={16} aria-hidden="true" />
                          <span>Source repository</span>
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      )}
                      {featured.websiteUrl && (
                        <a
                          href={featured.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${featured.title} public website`}
                          className="btn-secondary"
                        >
                          <span>Public website</span>
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      )}
                      {featured.adminPreviewUrl && (
                        <a
                          href={featured.adminPreviewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${featured.title} admin preview (sign-in required)`}
                          className="btn-ghost border border-border"
                        >
                          <span>Admin preview (sign-in required)</span>
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between border-t border-border bg-subtle p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
                  {featured.imageUrl ? (
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-border bg-surface">
                      <img
                        src={featured.imageUrl}
                        alt={featured.imageAlt ?? `${featured.title} preview`}
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover"
                      />
                    </div>
                  ) : (
                    <div>
                      <p className="font-mono text-xs text-muted-foreground">VERIFIED SYSTEM SPEC</p>
                      <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
                        <div className="flex items-center justify-between gap-4 py-3">
                          <dt className="font-mono text-xs text-muted-foreground">IDENTIFIER</dt>
                          <dd className="font-mono text-xs font-medium text-foreground">/{featured.slug}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-3">
                          <dt className="font-mono text-xs text-muted-foreground">DOMAIN</dt>
                          <dd className="font-medium text-foreground">{featured.category}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-3">
                          <dt className="font-mono text-xs text-muted-foreground">ROLE</dt>
                          <dd className="font-medium text-foreground">{featured.role ?? "Engineer"}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-3">
                          <dt className="font-mono text-xs text-muted-foreground">STACK COUNT</dt>
                          <dd className="font-mono text-xs font-medium text-foreground tabular-nums">
                            {featured.technologies.length} verified technologies
                          </dd>
                        </div>
                      </dl>
                    </div>
                  )}

                  {featured.evidenceNotes && featured.evidenceNotes.length > 0 && (
                    <div className="mt-6">
                      <p className="font-mono text-xs text-muted-foreground">EVIDENCE &amp; BOUNDARIES</p>
                      <ul className="mt-3 space-y-2.5 text-sm text-secondary-foreground">
                        {featured.evidenceNotes.map((note) => (
                          <li key={note} className="flex gap-2.5">
                            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </article>

            {secondary.length > 0 && (
              <div className="divide-y divide-border border-y border-border">
                {secondary.map((project, index) => (
                  <article
                    key={project.slug}
                    className="grid gap-4 py-6 md:grid-cols-[3.5rem_1.3fr_1fr_auto] md:items-center md:gap-6"
                  >
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {String(index + 2).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-accent">{project.category}</p>
                      <h3 className="mt-1 font-display text-2xl text-foreground">
                        <Link to={`/projects/${project.slug}`} className="hover:text-accent">
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-sm text-secondary-foreground">{project.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-sm border border-border bg-subtle px-2 py-0.5 font-mono text-xs text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link to={`/projects/${project.slug}`} className="btn-secondary shrink-0">
                      Read case study
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div
            role="status"
            className="mt-10 rounded-lg border border-border bg-surface p-8 text-sm text-secondary-foreground"
          >
            <p className="font-semibold text-foreground">No projects are currently published.</p>
            <p className="mt-2 max-w-xl">
              Published case studies appear here as soon as they are marked visible in Sanity Studio. You can also inspect public repositories directly via GitHub.
            </p>
            <div className="mt-4">
              <a href="#contact" className="btn-secondary">
                Request project walkthrough
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
