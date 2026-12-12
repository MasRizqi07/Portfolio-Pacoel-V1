import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Compass, Target } from "lucide-react";
import type { SiteSettings } from "@/features/portfolio-content/content-types";

const highlightIcons = [Code2, Compass, Target];

interface AboutSectionProps {
  settings: SiteSettings;
}

const AboutSection = ({ settings }: AboutSectionProps) => {
  return (
    <section id="about" className="section-padding">
      <div className="container-narrow">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow"><span className="size-1.5 rounded-full bg-primary" /> A little about me</p>
            <h2 className="section-title max-w-md">{settings.aboutHeading}</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 lg:pt-8"
          >
            <p className="text-lg leading-8 text-muted-foreground">
              {settings.aboutIntro}
            </p>
            <p className="leading-7 text-muted-foreground">
              {settings.aboutDetail}
            </p>
            <a href="#experience" className="group inline-flex items-center gap-2 pt-2 text-sm font-semibold text-primary">
              A bit more about my journey <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {settings.highlights.map((item, i) => {
            const Icon = highlightIcons[i % highlightIcons.length];
            return (
            <motion.article
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glow-hover group p-6 sm:p-7"
            >
              <div className="mb-9 grid size-11 place-items-center rounded-2xl border border-primary/15 bg-primary/[0.08] text-primary transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-105">
                <Icon size={20} />
              </div>
              <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">{item.label}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
            </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
