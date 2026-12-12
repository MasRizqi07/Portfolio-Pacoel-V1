import { motion } from "framer-motion";
import { Sparkles, Layers, Gauge, Heart } from "lucide-react";

const principles = [
  { icon: Sparkles, title: "Clean Code", desc: "Readable, well-structured code that tells a story and is easy to maintain." },
  { icon: Layers, title: "Scalable Architecture", desc: "Building systems designed to grow gracefully with increasing demands." },
  { icon: Gauge, title: "Performance First", desc: "Every millisecond counts. Optimizing for speed at every layer." },
  { icon: Heart, title: "Great UX", desc: "Technology should feel invisible. Users deserve delightful experiences." },
];

const PhilosophySection = () => {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="eyebrow"><span className="size-1.5 rounded-full bg-primary" /> Principles I build by</p>
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <h2 className="section-title">Good software should feel effortless.</h2>
            <p className="max-w-xl leading-7 text-muted-foreground lg:justify-self-end">
              The best work happens when solid engineering and empathy meet. These are the principles I bring to every project.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card glow-hover flex gap-4 p-6 sm:p-7"
            >
              <div className="grid size-11 shrink-0 place-items-center rounded-2xl border border-primary/15 bg-primary/[0.08]">
                <p.icon className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="mb-1 font-display font-semibold text-foreground">{p.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
