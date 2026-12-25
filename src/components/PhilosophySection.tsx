import type { SiteSettings } from "@/features/portfolio-content/content-types";

interface PhilosophySectionProps {
  settings: SiteSettings;
}

const PhilosophySection = ({ settings }: PhilosophySectionProps) => {
  return (
    <section aria-labelledby="principles-heading" className="section-band bg-subtle">
      <div className="monograph-container">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="section-index">ENGINEERING STANDARDS</p>
            <h2 id="principles-heading" className="display-section mt-3 text-foreground">
              {settings.philosophyHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-secondary-foreground">
              {settings.philosophyDescription}
            </p>
          </div>

          <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {settings.principles.map((principle, index) => (
              <div
                key={principle.label}
                className="rounded-md border border-border bg-surface p-6"
              >
                <span className="font-mono text-xs text-accent tabular-nums">
                  RULE {String(index + 1).padStart(2, "0")}
                </span>
                <dt className="mt-3 text-base font-semibold text-foreground">{principle.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-secondary-foreground">
                  {principle.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
