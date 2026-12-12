import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Compass, Target } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Thoughtful engineering", desc: "Building maintainable foundations that are easy to extend." },
  { icon: Compass, label: "User-first decisions", desc: "Keeping clarity and accessibility at the heart of the experience." },
  { icon: Target, label: "Purposeful details", desc: "Sweating the small things that make a product feel complete." },
];

const AboutSection = () => {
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
            <h2 className="section-title max-w-md">Curiosity is where the good work starts.</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 lg:pt-8"
          >
            <p className="text-lg leading-8 text-muted-foreground">
              I&apos;m <span className="font-medium text-foreground">Achmad Rizqi Mubarok</span>, an Informatics Engineering student based in Surabaya, Indonesia. I love turning complex ideas into useful, considered digital products.
            </p>
            <p className="leading-7 text-muted-foreground">
              My work brings together full-stack development, clean architecture, and an eye for the details people feel every time they use a product. I&apos;m always exploring better ways to build software that is both capable and genuinely enjoyable.
            </p>
            <a href="#experience" className="group inline-flex items-center gap-2 pt-2 text-sm font-semibold text-primary">
              A bit more about my journey <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {highlights.map((item, i) => (
            <motion.article
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glow-hover group p-6 sm:p-7"
            >
              <div className="mb-9 grid size-11 place-items-center rounded-2xl border border-primary/15 bg-primary/[0.08] text-primary transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-105">
                <item.icon size={20} />
              </div>
              <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">{item.label}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
