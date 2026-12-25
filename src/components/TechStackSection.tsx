import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { PortfolioProject, PortfolioSkillGroup, SiteSettings } from "@/features/portfolio-content/content-types";
import { projectSkillMatrix } from "@/features/portfolio-content/projections";

interface TechStackSectionProps {
  settings: SiteSettings;
  skillGroups: PortfolioSkillGroup[];
  projects?: PortfolioProject[];
}

const TechStackSection = ({ settings, skillGroups, projects = [] }: TechStackSectionProps) => {
  const matrix = projectSkillMatrix(skillGroups, projects);
  const tabKeys = ["all", ...matrix.map((group) => group.title)];
  const [selectedGroup, setSelectedGroup] = useState<string>("all");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const visibleGroups =
    selectedGroup === "all"
      ? matrix
      : matrix.filter((group) => group.title === selectedGroup);

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabKeys.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabKeys.length) % tabKeys.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabKeys.length - 1;

    if (nextIndex === null) return;
    event.preventDefault();
    setSelectedGroup(tabKeys[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="tech" aria-labelledby="tech-heading" className="section-band">
      <div className="monograph-container">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="section-index">04 / CAPABILITIES &amp; STACK</p>
            <h2 id="tech-heading" className="display-section mt-3 text-foreground">
              {settings.skillsHeading}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-secondary-foreground lg:col-span-5">
            {settings.skillsDescription}
          </p>
        </div>

        {matrix.length > 0 ? (
          <>
            <div
              role="tablist"
              aria-label="Filter capability groups"
              className="mt-8 flex flex-wrap gap-2"
            >
              {tabKeys.map((key, index) => {
                const active = selectedGroup === key;
                const label = key === "all" ? `All groups (${matrix.length})` : key;
                return (
                  <button
                    key={key}
                    id={`tech-tab-${index}`}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    tabIndex={active ? 0 : -1}
                    aria-selected={active}
                    aria-controls="tech-stack-panel"
                    onClick={() => setSelectedGroup(key)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`min-h-[44px] rounded-full border px-4 text-xs font-semibold transition-colors ${
                      active
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border-strong bg-surface text-secondary-foreground hover:border-foreground hover:text-foreground"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div
              id="tech-stack-panel"
              role="tabpanel"
              aria-labelledby={`tech-tab-${Math.max(0, tabKeys.indexOf(selectedGroup))}`}
              className="mt-8 divide-y divide-border border-y border-border"
            >
              {visibleGroups.map((group, groupIndex) => (
                <div
                  key={group.title}
                  className="grid gap-5 py-7 lg:grid-cols-12 lg:gap-8"
                >
                  <div className="lg:col-span-4">
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      GROUP {String(groupIndex + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1.5 text-lg font-semibold text-foreground">{group.title}</h3>
                    <p className="mt-1.5 text-sm text-secondary-foreground">{group.description}</p>
                  </div>

                  <div className="flex flex-wrap content-start gap-2.5 lg:col-span-8">
                    {group.entries.map((entry) =>
                      entry.matchedProjects.length > 0 ? (
                        <Link
                          key={entry.name}
                          to={`/projects/${entry.matchedProjects[0].slug}`}
                          title={`Used in ${entry.matchedProjects.map((p) => p.title).join(", ")}`}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border-strong bg-surface px-3.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                        >
                          <span>{entry.name}</span>
                          <span className="rounded-sm bg-subtle px-1.5 py-0.5 font-mono text-[11px] text-accent tabular-nums">
                            {entry.matchedProjects.length} {entry.matchedProjects.length === 1 ? "project" : "projects"}
                          </span>
                        </Link>
                      ) : (
                        <span
                          key={entry.name}
                          className="inline-flex min-h-[44px] items-center rounded-md border border-border bg-subtle px-3.5 text-sm font-medium text-secondary-foreground"
                        >
                          {entry.name}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div
            role="status"
            className="mt-8 rounded-lg border border-border bg-surface p-6 text-sm text-secondary-foreground"
          >
            <p className="font-semibold text-foreground">No skill groups are currently published.</p>
            <p className="mt-1">Check back once capability groups are published in the CMS.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default TechStackSection;
