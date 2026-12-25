import { useState } from "react";
import type { PortfolioExperience, SiteSettings } from "@/features/portfolio-content/content-types";

interface ExperienceSectionProps {
  settings: SiteSettings;
  experiences: PortfolioExperience[];
}

type TrackFilter = "all" | "engineering" | "leadership" | "education";

const trackLabels: Record<TrackFilter, string> = {
  all: "All tracks",
  engineering: "Engineering",
  leadership: "Leadership",
  education: "Education",
};

const ExperienceSection = ({ settings, experiences }: ExperienceSectionProps) => {
  const [filter, setFilter] = useState<TrackFilter>("all");
  const sorted = [...experiences].sort((a, b) => a.order - b.order);

  const availableKinds = Array.from(
    new Set(sorted.map((item) => item.kind).filter((kind): kind is NonNullable<typeof kind> => Boolean(kind))),
  );

  const visibleExperiences =
    filter === "all" ? sorted : sorted.filter((item) => item.kind === filter);

  return (
    <section id="experience" aria-labelledby="experience-heading" className="section-band">
      <div className="monograph-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <p className="section-index">05 / TRACK &amp; LEADERSHIP</p>
            <h2 id="experience-heading" className="display-section mt-3 text-foreground">
              {settings.experienceHeading}
            </h2>

            {availableKinds.length > 1 && (
              <div
                role="group"
                aria-label="Filter experience track"
                className="mt-6 flex flex-wrap gap-2"
              >
                {(["all", ...availableKinds] as TrackFilter[]).map((kind) => {
                  const active = filter === kind;
                  return (
                    <button
                      key={kind}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(kind)}
                      className={`min-h-[44px] rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                        active
                          ? "border-accent bg-accent text-accent-foreground"
                          : "border-border-strong bg-surface text-secondary-foreground hover:border-foreground hover:text-foreground"
                      }`}
                    >
                      {trackLabels[kind]}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="min-w-0 lg:col-span-8">
            {visibleExperiences.length > 0 ? (
              <ol className="divide-y divide-border border-y border-border">
                {visibleExperiences.map((item) => (
                  <li
                    key={`${item.title}-${item.dateLabel}`}
                    className="grid gap-4 py-7 sm:grid-cols-[9.5rem_1fr] sm:gap-8"
                  >
                    <div>
                      <p className="font-mono text-xs font-medium text-foreground tabular-nums">
                        {item.dateLabel}
                      </p>
                      {item.kind && (
                        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                          {item.kind}
                        </p>
                      )}
                    </div>

                    <div className="min-w-0">
                      {item.organization && (
                        <p className="font-mono text-xs font-medium text-accent">{item.organization}</p>
                      )}
                      <h3 className="mt-1 text-xl font-semibold text-foreground">{item.title}</h3>
                      <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-secondary-foreground">
                        {item.description}
                      </p>
                      {item.highlights && item.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2 text-sm text-secondary-foreground">
                          {item.highlights.map((bullet) => (
                            <li key={bullet} className="flex gap-2.5">
                              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <div
                role="status"
                className="rounded-lg border border-border bg-surface p-6 text-sm text-secondary-foreground"
              >
                <p className="font-semibold text-foreground">No experience entries are currently published.</p>
                {filter !== "all" && (
                  <button
                    type="button"
                    onClick={() => setFilter("all")}
                    className="mt-3 text-sm font-semibold text-accent underline underline-offset-4"
                  >
                    Show all tracks
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
