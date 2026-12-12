import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, GraduationCap, Layers, type LucideIcon } from "lucide-react";
import type { SiteSettings, PortfolioExperience } from "@/features/portfolio-content/content-types";

const experienceIcons: LucideIcon[] = [BriefcaseBusiness, Layers, GraduationCap];

interface ExperienceSectionProps {
  settings: SiteSettings;
  experiences: PortfolioExperience[];
}

const ExperienceSection = ({ settings, experiences }: ExperienceSectionProps) => {
  return (
    <section id="experience" className="section-padding">
      <div className="container-narrow">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="eyebrow"><span className="size-1.5 rounded-full bg-primary" /> The path so far</p>
          <h2 className="section-title">{settings.experienceHeading}</h2>
        </motion.div>

        <div className="relative mt-10 space-y-4 before:absolute before:bottom-8 before:left-[1.35rem] before:top-8 before:w-px before:bg-gradient-to-b before:from-primary/50 before:via-border before:to-transparent sm:space-y-5">
          {experiences.map((item, i) => {
            const Icon = experienceIcons[i % experienceIcons.length];
            return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card relative grid gap-4 p-5 sm:grid-cols-[3.5rem_1fr_auto] sm:items-center sm:gap-6 sm:p-7"
            >
              <div className="relative z-10 grid size-11 place-items-center rounded-2xl border border-primary/20 bg-background text-primary shadow-[0_0_2rem_hsl(var(--primary)/0.08)]">
                <Icon size={19} />
              </div>
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  {item.organization && (
                    <>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">{item.organization}</span>
                      <span className="size-1 rounded-full bg-border" />
                    </>
                  )}
                  <span className="text-xs text-muted-foreground">{item.dateLabel}</span>
                </div>
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">{item.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{item.description}</p>
              </div>
              {item.dateLabel.toLowerCase() === "present" && <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/20 bg-primary/[0.07] px-3 py-1.5 text-[10px] font-medium text-primary sm:justify-self-end">Current focus <ArrowUpRight size={12} /></span>}
            </motion.article>
            );
          })}
        </div>
        {experiences.length === 0 && (
          <p className="mt-10 rounded-2xl border border-border/70 bg-background/30 p-6 text-sm text-muted-foreground" role="status">
            No experience entries are currently published.
          </p>
        )}
      </div>
    </section>
  );
};

export default ExperienceSection;
