import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ExternalLink, Github, Search, X } from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import { usePortfolioContent } from "@/features/portfolio-content/use-portfolio-content";
import { projectArchiveReadModel } from "@/features/portfolio-content/projections";
import { applyPageMetadata } from "@/lib/document-meta";

const ProjectsPage = () => {
  const contentState = usePortfolioContent();
  const { data } = contentState;
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") ?? "";
  const technology = searchParams.get("tech") ?? "";
  const query = searchParams.get("q") ?? "";

  const archive = useMemo(
    () => projectArchiveReadModel(data.projects, { category, technology, query }),
    [category, data.projects, query, technology],
  );

  useEffect(() => {
    applyPageMetadata({
      title: `Case Studies | ${data.settings.displayName}`,
      description: data.settings.projectsDescription,
    });
  }, [data.settings.displayName, data.settings.projectsDescription]);

  const updateFilter = (key: "category" | "tech" | "q", value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  return (
    <SiteLayout contentState={contentState}>
      <section className="monograph-container py-12 sm:py-16 lg:py-20">
        <div className="border-b border-border pb-8">
          <p className="section-index">ARCHIVE / CASE STUDIES</p>
          <h1 className="display-hero mt-3 max-w-3xl text-foreground">
            {data.settings.projectsHeading}
          </h1>
          <p className="mt-4 max-w-[62ch] text-base text-secondary-foreground">
            {data.settings.projectsDescription}
          </p>
        </div>

        <div className="mt-8 grid gap-5 rounded-lg border border-border bg-surface p-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <label htmlFor="project-search" className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Search systems
            </label>
            <div className="relative mt-2">
              <Search
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(event) => updateFilter("q", event.target.value)}
                placeholder="Filter by title, domain, or stack..."
                className="min-h-[44px] w-full rounded-md border border-border-strong bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent"
              />
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Category
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={!category}
                onClick={() => updateFilter("category", "")}
                className={`min-h-[44px] rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                  !category
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border-strong bg-background text-secondary-foreground hover:border-foreground hover:text-foreground"
                }`}
              >
                All ({archive.totalCount})
              </button>
              {archive.categories.map((cat) => {
                const active = category.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateFilter("category", active ? "" : cat)}
                    className={`min-h-[44px] rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                      active
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border-strong bg-background text-secondary-foreground hover:border-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 lg:col-span-3 lg:justify-end">
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              Showing {archive.items.length} of {archive.totalCount}
            </span>
            {archive.hasActiveFilters && (
              <button type="button" onClick={resetFilters} className="btn-secondary">
                <X size={14} aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {archive.technologies.length > 0 && (
            <div className="border-t border-border pt-4 lg:col-span-12">
              <p className="font-mono text-xs text-muted-foreground">FILTER BY TECHNOLOGY</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {archive.technologies.map((tech) => {
                  const active = technology.toLowerCase() === tech.name.toLowerCase();
                  return (
                    <button
                      key={tech.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => updateFilter("tech", active ? "" : tech.name)}
                      className={`min-h-[44px] rounded-full border px-3 font-mono text-xs transition-colors ${
                        active
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border bg-subtle text-foreground hover:border-foreground"
                      }`}
                    >
                      {tech.name} ({tech.count})
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {archive.items.length > 0 ? (
          <div className="mt-8 space-y-6">
            {archive.items.map((project, index) => (
              <article
                key={project.slug}
                className="rounded-lg border border-border-strong bg-surface p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                    <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    <span>&middot;</span>
                    <span className="font-medium text-accent">{project.category}</span>
                    {project.year && (
                      <>
                        <span>&middot;</span>
                        <span>{project.year}</span>
                      </>
                    )}
                  </div>
                  {project.statusLabel && (
                    <span className="rounded-sm border border-border bg-subtle px-2.5 py-1 font-mono text-xs text-foreground">
                      {project.statusLabel}
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-display text-3xl text-foreground">
                  <Link to={`/projects/${project.slug}`} className="hover:text-accent">
                    {project.title}
                  </Link>
                </h2>

                <p className="mt-3 max-w-[68ch] text-base leading-relaxed text-secondary-foreground">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-border bg-subtle px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                  <Link to={`/projects/${project.slug}`} className="btn-primary">
                    Open case study
                  </Link>
                  {project.repositoryUrl && (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>Source repository</span>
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
                      <span>Public website</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                  {project.adminPreviewUrl && (
                    <a
                      href={project.adminPreviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost border border-border"
                    >
                      <span>Admin preview (sign-in required)</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div
            role="status"
            className="mt-8 rounded-lg border border-border bg-surface p-8 text-sm text-secondary-foreground"
          >
            <p className="font-semibold text-foreground">
              {archive.hasActiveFilters
                ? "No case studies match the active filters."
                : "No projects are currently published."}
            </p>
            <p className="mt-2">
              {archive.hasActiveFilters
                ? "Clear one or more filters to view all published systems."
                : "Published case studies appear here as soon as they are enabled in Sanity Studio."}
            </p>
            {archive.hasActiveFilters && (
              <button type="button" onClick={resetFilters} className="btn-secondary mt-4">
                Reset filters
              </button>
            )}
          </div>
        )}
      </section>
    </SiteLayout>
  );
};

export default ProjectsPage;
