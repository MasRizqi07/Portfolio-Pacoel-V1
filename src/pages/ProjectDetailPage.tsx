import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import { usePortfolioContent } from "@/features/portfolio-content/use-portfolio-content";
import { findProjectBySlug } from "@/features/portfolio-content/projections";
import { applyPageMetadata } from "@/lib/document-meta";

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const contentState = usePortfolioContent();
  const { data } = contentState;

  const { project, previous, next } = useMemo(
    () => findProjectBySlug(data.projects, slug),
    [data.projects, slug],
  );

  useEffect(() => {
    if (project) {
      applyPageMetadata({
        title: `${project.title} | Case Study | Pacoel.dev`,
        description: project.description,
      });
    } else {
      applyPageMetadata({
        title: "Case Study Not Found | Pacoel.dev",
        description: "The requested project case study is not available.",
      });
    }
  }, [project]);

  return (
    <SiteLayout contentState={contentState}>
      <article className="monograph-container py-12 sm:py-16 lg:py-20">
        <Link
          to="/projects"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-secondary-foreground hover:text-foreground"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to all case studies</span>
        </Link>

        {!project ? (
          <div className="mt-8 rounded-lg border border-border bg-surface p-8">
            <p className="section-index">CASE STUDY NOT FOUND</p>
            <h1 className="display-section mt-3 text-foreground">
              No published case study matches &ldquo;{slug}&rdquo;.
            </h1>
            <p className="mt-3 max-w-xl text-sm text-secondary-foreground">
              The project may have been renamed or unpublished. Return to the archive to view all verified systems.
            </p>
            <div className="mt-6">
              <Link to="/projects" className="btn-primary">
                Browse published case studies
              </Link>
            </div>
          </div>
        ) : (
          <>
            <header className="mt-6 border-b border-border pb-10">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-muted-foreground">
                <span className="font-medium text-accent">{project.category}</span>
                {project.year && <span>&middot; {project.year}</span>}
                {project.role && <span>&middot; {project.role}</span>}
                {project.statusLabel && (
                  <span className="rounded-sm border border-border bg-subtle px-2 py-0.5 text-foreground">
                    {project.statusLabel}
                  </span>
                )}
              </div>

              <h1 className="display-hero mt-4 max-w-4xl text-foreground">{project.title}</h1>
              <p className="mt-5 max-w-[66ch] text-lg leading-relaxed text-secondary-foreground">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <Github size={16} aria-hidden="true" />
                    <span>Inspect source repository</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
                {project.websiteUrl && (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <span>Visit public website</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
                {project.adminPreviewUrl && (
                  <a
                    href={project.adminPreviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <span>Admin preview (sign-in required)</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </header>

            {project.imageUrl && (
              <div className="mt-10 aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-subtle">
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt ?? `${project.title} overview`}
                  width={1200}
                  height={675}
                  className="size-full object-cover"
                />
              </div>
            )}

            <div className="mt-10 grid gap-12 lg:grid-cols-12">
              <div className="space-y-10 lg:col-span-8">
                {project.problemStatement && (
                  <section aria-labelledby="problem-heading">
                    <p className="section-index">01 / CONTEXT &amp; PROBLEM</p>
                    <h2 id="problem-heading" className="mt-2 font-display text-3xl text-foreground">
                      Operational problem
                    </h2>
                    <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-secondary-foreground">
                      {project.problemStatement}
                    </p>
                  </section>
                )}

                {project.architectureSummary && (
                  <section aria-labelledby="architecture-heading" className="border-t border-border pt-8">
                    <p className="section-index">02 / SYSTEM ARCHITECTURE</p>
                    <h2 id="architecture-heading" className="mt-2 font-display text-3xl text-foreground">
                      Structure and boundaries
                    </h2>
                    <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-secondary-foreground">
                      {project.architectureSummary}
                    </p>
                  </section>
                )}

                {project.keyDecisions && project.keyDecisions.length > 0 && (
                  <section aria-labelledby="decisions-heading" className="border-t border-border pt-8">
                    <p className="section-index">03 / KEY ENGINEERING DECISIONS</p>
                    <h2 id="decisions-heading" className="mt-2 font-display text-3xl text-foreground">
                      Trade-offs and rationale
                    </h2>
                    <ol className="mt-6 divide-y divide-border border-y border-border">
                      {project.keyDecisions.map((decision, index) => (
                        <li key={decision.title} className="grid gap-3 py-5 sm:grid-cols-[3rem_1fr]">
                          <span className="font-mono text-xs text-accent tabular-nums">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <h3 className="text-base font-semibold text-foreground">{decision.title}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-secondary-foreground">
                              {decision.rationale}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
              </div>

              <aside className="space-y-6 lg:col-span-4">
                <div className="rounded-lg border border-border bg-surface p-6">
                  <p className="font-mono text-xs text-muted-foreground">VERIFIED STACK</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-border bg-subtle px-2.5 py-1 font-mono text-xs text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.evidenceNotes && project.evidenceNotes.length > 0 && (
                  <div className="rounded-lg border border-border bg-surface p-6">
                    <p className="font-mono text-xs text-muted-foreground">VERIFICATION &amp; SCOPE</p>
                    <ul className="mt-4 space-y-3 text-sm text-secondary-foreground">
                      {project.evidenceNotes.map((note) => (
                        <li key={note} className="flex gap-2.5">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rounded-lg border border-border bg-subtle p-6">
                  <p className="text-sm font-semibold text-foreground">Want a technical walkthrough?</p>
                  <p className="mt-2 text-sm text-secondary-foreground">
                    Ask about schema design, deployment setup, or lessons learned from building this system.
                  </p>
                  <Link to="/#contact" className="btn-primary mt-4 w-full">
                    Discuss this project
                  </Link>
                </div>
              </aside>
            </div>

            {(previous || next) && (
              <nav
                aria-label="Adjacent case studies"
                className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
              >
                <div>
                  {previous && (
                    <Link
                      to={`/projects/${previous.slug}`}
                      className="block rounded-md border border-border bg-surface p-4 transition-colors hover:border-foreground"
                    >
                      <span className="font-mono text-xs text-muted-foreground">PREVIOUS CASE STUDY</span>
                      <p className="mt-1 font-display text-2xl text-foreground">{previous.title}</p>
                    </Link>
                  )}
                </div>
                <div className="sm:text-right">
                  {next && (
                    <Link
                      to={`/projects/${next.slug}`}
                      className="block rounded-md border border-border bg-surface p-4 transition-colors hover:border-foreground"
                    >
                      <span className="font-mono text-xs text-muted-foreground">NEXT CASE STUDY</span>
                      <p className="mt-1 font-display text-2xl text-foreground">{next.title}</p>
                    </Link>
                  )}
                </div>
              </nav>
            )}
          </>
        )}
      </article>
    </SiteLayout>
  );
};

export default ProjectDetailPage;
