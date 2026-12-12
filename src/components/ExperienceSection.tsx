import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Layers, Laptop } from "lucide-react";

const timeline = [
  {
    year: "Present",
    title: "Full-Stack Web Developer",
    desc: "Building complete web applications from frontend to backend, focusing on modern tech stacks and scalable architecture.",
    icon: Laptop,
    type: "Development",
  },
  {
    year: "2023",
    title: "Frontend Developer",
    desc: "Deepened expertise in React, Next.js, and modern CSS frameworks. Delivered responsive, performant user interfaces.",
    icon: Layers,
    type: "Learning & practice",
  },
  {
    year: "2022",
    title: "Informatics Engineering Student",
    desc: "Began the journey into computer science and software engineering, building a strong foundation in algorithms and data structures.",
    icon: GraduationCap,
    type: "Education",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="container-narrow">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="eyebrow"><span className="size-1.5 rounded-full bg-primary" /> The path so far</p>
          <h2 className="section-title">Learning, building, and moving forward.</h2>
        </motion.div>

        <div className="relative mt-10 space-y-4 before:absolute before:bottom-8 before:left-[1.35rem] before:top-8 before:w-px before:bg-gradient-to-b before:from-primary/50 before:via-border before:to-transparent sm:space-y-5">
          {timeline.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card relative grid gap-4 p-5 sm:grid-cols-[3.5rem_1fr_auto] sm:items-center sm:gap-6 sm:p-7"
            >
              <div className="relative z-10 grid size-11 place-items-center rounded-2xl border border-primary/20 bg-background text-primary shadow-[0_0_2rem_hsl(var(--primary)/0.08)]">
                <item.icon size={19} />
              </div>
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">{item.type}</span>
                  <span className="size-1 rounded-full bg-border" />
                  <span className="text-xs text-muted-foreground">{item.year}</span>
                </div>
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">{item.title}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{item.desc}</p>
              </div>
              {i === 0 && <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/20 bg-primary/[0.07] px-3 py-1.5 text-[10px] font-medium text-primary sm:justify-self-end">Current focus <ArrowUpRight size={12} /></span>}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
