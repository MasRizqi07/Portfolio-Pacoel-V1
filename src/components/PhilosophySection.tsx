import { motion } from "framer-motion";
import { Gauge, Heart, Layers, Sparkles } from "lucide-react";
import type { SiteSettings } from "@/features/portfolio-content/content-types";

const principleIcons = [Sparkles, Layers, Gauge, Heart];

interface PhilosophySectionProps {
  settings: SiteSettings;
}

const PhilosophySection = ({ settings }: PhilosophySectionProps) => {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="eyebrow"><span className="size-1.5 rounded-full bg-primary" /> Principles I build by</p>
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <h2 className="section-title">{settings.philosophyHeading}</h2>
            <p className="max-w-xl leading-7 text-muted-foreground lg:justify-self-end">
              {settings.philosophyDescription}
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {settings.principles.map((p, i) => {
            const Icon = principleIcons[i % principleIcons.length];
            return (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card glow-hover flex gap-4 p-6 sm:p-7"
            >
              <div className="grid size-11 shrink-0 place-items-center rounded-2xl border border-primary/15 bg-primary/[0.08]">
                <Icon className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="mb-1 font-display font-semibold text-foreground">{p.label}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{p.description}</p>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
