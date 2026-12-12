import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";
import type { SiteSettings } from "@/features/portfolio-content/content-types";
import { getSocialIcon, isExternalHttpLink } from "@/lib/social-links";

interface HeroSectionProps {
  settings: SiteSettings;
}

const HeroSection = ({ settings }: HeroSectionProps) => {
  return (
    <section className="relative flex min-h-[min(900px,100svh)] items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pb-24 lg:pt-36">
      <div className="pointer-events-none absolute -right-36 top-1/4 size-[34rem] rounded-full bg-primary/[0.07] blur-[110px]" />
      <div className="container-narrow relative grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 space-y-7"
        >
          <div className="eyebrow">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-primary/50" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            {settings.heroEyebrow}
          </div>

          <h1 className="max-w-3xl text-[clamp(3.2rem,8vw,6.6rem)] font-semibold leading-[0.98] tracking-[-0.075em] text-foreground">
            {settings.heroHeadline}
          </h1>

          <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {settings.heroDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_0_2.5rem_hsl(var(--primary)/0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_3rem_hsl(var(--primary)/0.28)]"
            >
              Explore my work <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border bg-white/[0.025] px-5 text-sm font-medium text-foreground transition-all duration-300 hover:border-primary/40 hover:bg-white/[0.05]"
            >
              <Mail size={16} /> Get in touch
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-muted-foreground">
            <span className="font-medium text-foreground/80">Find me on</span>
            {settings.socialLinks.slice(0, 3).map((social) => {
              const Icon = getSocialIcon(social.label);
              const isExternal = isExternalHttpLink(social.href);
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                >
                  <Icon size={14} /> {social.label} <ArrowUpRight size={12} />
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[27rem] lg:mr-3"
        >
          <div className="relative mx-5 my-6">
            <div className="orbit-ring" />
            <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-primary/20 via-transparent to-accent/10 blur-2xl" />
            <div className="hero-portrait glass-card glow-border relative overflow-hidden rounded-[2rem] p-2">
              <img
                src={settings.profileImageUrl ?? profilePhoto}
                alt={settings.profileImageAlt || `${settings.displayName} — ${settings.role}`}
                width={1024}
                height={1024}
                className="aspect-[4/4.7] w-full rounded-[1.5rem] object-cover object-center"
              />
              <div className="absolute inset-x-2 bottom-2 rounded-b-[1.4rem] bg-gradient-to-t from-background/95 via-background/65 to-transparent px-5 pb-5 pt-16">
                <p className="font-display text-lg font-semibold text-foreground">{settings.displayName}</p>
                <p className="mt-1 text-xs text-muted-foreground">{settings.role} · {settings.location}</p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.85 }}
              className="glass-card absolute -left-7 top-10 flex items-center gap-3 rounded-2xl p-3.5 sm:-left-12"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary"><ArrowDown size={17} /></span>
              <span><span className="block text-xs font-semibold text-foreground">Always learning</span><span className="mt-0.5 block text-[10px] text-muted-foreground">Curious by default</span></span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="glass-card absolute -bottom-5 -right-5 rounded-2xl p-4 sm:-right-10"
            >
              <p className="font-mono text-[10px] text-primary">{"< craft + curiosity />"}</p>
              <p className="mt-1 text-xs font-medium text-foreground">Made with intention</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
