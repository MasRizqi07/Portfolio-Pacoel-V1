import { motion } from "framer-motion";
import { Braces, Code2, Database, PanelsTopLeft, Wrench, type LucideIcon } from "lucide-react";
import type { SiteSettings, PortfolioSkillGroup } from "@/features/portfolio-content/content-types";

const categoryIcons: Record<string, LucideIcon> = {
  frontend: PanelsTopLeft,
  backend: Braces,
  database: Database,
  "tools & design": Wrench,
};

interface TechStackSectionProps {
  settings: SiteSettings;
  skillGroups: PortfolioSkillGroup[];
}

const TechStackSection = ({ settings, skillGroups }: TechStackSectionProps) => {
  return (
    <section id="tech" className="section-padding">
      <div className="container-narrow">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="eyebrow"><span className="size-1.5 rounded-full bg-primary" /> Tools of the trade</p>
          <h2 className="section-title">{settings.skillsHeading}</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            {settings.skillsDescription}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((cat, ci) => {
            const Icon = categoryIcons[cat.title.toLowerCase()] ?? Code2;
            return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: ci * 0.08 }}
              className="glass-card glow-hover min-h-[17rem] p-6"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary"><Icon size={19} /></span>
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground/60">0{ci + 1}</span>
              </div>
              <h3 className="mt-7 font-display text-lg font-semibold text-foreground">{cat.title}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{cat.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border/80 bg-background/40 px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors duration-300 hover:border-primary/30 hover:text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
            );
          })}
        </div>
        {skillGroups.length === 0 && (
          <p className="mt-10 rounded-2xl border border-border/70 bg-background/30 p-6 text-sm text-muted-foreground" role="status">
            No skill groups are currently published.
          </p>
        )}
      </div>
    </section>
  );
};

export default TechStackSection;
