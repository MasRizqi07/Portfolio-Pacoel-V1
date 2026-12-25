import type { SiteSettings } from "@/features/portfolio-content/content-types";

interface AboutSectionProps {
  settings: SiteSettings;
}

const AboutSection = ({ settings }: AboutSectionProps) => {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-band">
      <div className="monograph-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-5">
            <p className="section-index">03 / PROFILE &amp; APPROACH</p>
            <h2 id="about-heading" className="display-section mt-3 text-foreground">
              {settings.aboutHeading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-secondary-foreground">
              {settings.aboutIntro}
            </p>
            <p className="mt-4 text-base leading-relaxed text-secondary-foreground">
              {settings.aboutDetail}
            </p>
            <div className="mt-6">
              <a
                href="#experience"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-accent underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
              >
                Review track and leadership
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <ol className="divide-y divide-border border-y border-border">
              {settings.highlights.map((item, index) => (
                <li
                  key={item.label}
                  className="grid gap-3 py-6 sm:grid-cols-[3.5rem_1fr] sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-xs text-accent tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{item.label}</h3>
                    <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-secondary-foreground">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
