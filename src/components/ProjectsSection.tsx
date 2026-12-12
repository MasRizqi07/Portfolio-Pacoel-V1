import { motion } from "framer-motion";
import { Layers3, ShoppingBag, Sparkles } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce application with product management, cart system, and payment integration.",
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    category: "Full-stack application",
    icon: ShoppingBag,
    accent: "from-primary/20 via-primary/5 to-transparent",
    preview: ["Product catalog", "Cart & checkout", "Admin dashboard"],
  },
  {
    title: "Task Management App",
    description: "A collaborative project management tool with real-time updates and team workspace features.",
    tech: ["Next.js", "PostgreSQL", "Express", "Tailwind CSS"],
    category: "Productivity platform",
    icon: Layers3,
    accent: "from-accent/20 via-accent/5 to-transparent",
    preview: ["Team workspace", "Project timeline", "Live activity"],
  },
  {
    title: "Portfolio Website",
    description: "A modern developer portfolio with smooth animations, glassmorphism design, and responsive layout.",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    category: "Personal website",
    icon: Sparkles,
    accent: "from-primary/15 via-accent/5 to-transparent",
    preview: ["Selected work", "About & experience", "Direct contact"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="container-narrow">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="eyebrow"><span className="size-1.5 rounded-full bg-primary" /> Selected work</p>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="section-title max-w-2xl">Ideas, shaped into digital experiences.</h2>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground md:pb-1">
              A snapshot of the kinds of products and problems I enjoy working on.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="project-card glass-card glow-hover group overflow-hidden"
            >
              <div aria-hidden="true" className={`project-visual bg-gradient-to-br ${project.accent}`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.08),transparent_65%)]" />
                <div className="project-window">
                  <div className="mb-3 flex items-center gap-1.5 border-b border-border/70 pb-2.5">
                    <span className="size-1.5 rounded-full bg-primary/80" />
                    <span className="size-1.5 rounded-full bg-muted-foreground/30" />
                    <span className="size-1.5 rounded-full bg-muted-foreground/30" />
                    <span className="ml-auto font-mono text-[8px] text-muted-foreground/60">pacoel.dev / work</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary"><project.icon size={16} /></span>
                    <span className="h-2 w-24 rounded-full bg-foreground/15" />
                    <span className="ml-auto size-4 rounded-full border border-primary/30" />
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {project.preview.map((item, index) => (
                      <div key={item} className="rounded-md border border-border/60 bg-white/[0.025] p-2">
                        <span className={`mb-2 block h-8 rounded-sm ${index === 0 ? "bg-primary/15" : "bg-white/[0.04]"}`} />
                        <span className="block h-1 w-full rounded-full bg-foreground/10" />
                        <span className="mt-1 block h-1 w-2/3 rounded-full bg-foreground/[0.06]" />
                      </div>
                    ))}
                  </div>
                </div>
                <span className="absolute bottom-3 left-4 font-mono text-[10px] tracking-[0.18em] text-foreground/40">PROJECT 0{i + 1}</span>
              </div>

              <div className="space-y-4 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">{project.category}</span>
                  <span className="font-mono text-[10px] text-muted-foreground/50">0{i + 1}</span>
                </div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">{project.title}</h3>
                <p className="min-h-[4.5rem] text-sm leading-6 text-muted-foreground">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 border-t border-border/70 pt-4">
                  {project.tech.map((t) => (
                    <span key={t} className="rounded-full bg-muted/80 px-2.5 py-1.5 text-[10px] font-medium text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
