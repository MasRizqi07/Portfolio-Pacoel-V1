import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import profileNightHero from "@/assets/profile-gallery/profile-night-hero.jpg";
import profileNight1 from "@/assets/profile-gallery/profile-night-1.jpg";
import profileNight2 from "@/assets/profile-gallery/profile-night-2.jpg";
import profileNight3 from "@/assets/profile-gallery/profile-night-3.jpg";
import profileFace1 from "@/assets/profile-gallery/profile-face-1.jpg";
import profileFace2 from "@/assets/profile-gallery/profile-face-2.jpg";
import profileFace3 from "@/assets/profile-gallery/profile-face-3.jpg";
import profileFace9 from "@/assets/profile-gallery/profile-face-9.jpg";
import type { SiteSettings } from "@/features/portfolio-content/content-types";
import { getSocialIcon, isExternalHttpLink } from "@/lib/social-links";

interface HeroSectionProps {
  settings: SiteSettings;
}

const portraitGallery = [
  {
    src: profileNightHero,
    alt: "Achmad Rizqi Mubarok standing in warm backlight against a night backdrop",
  },
  {
    src: profileNight1,
    alt: "Achmad Rizqi Mubarok at night beside a street sign",
  },
  {
    src: profileNight2,
    alt: "Achmad Rizqi Mubarok walking at night beside a street sign",
  },
  {
    src: profileNight3,
    alt: "Achmad Rizqi Mubarok posing beside a street sign at night",
  },
  {
    src: profileFace1,
    alt: "Portrait of Achmad Rizqi Mubarok in front of a bamboo structure",
  },
  {
    src: profileFace2,
    alt: "Close portrait of Achmad Rizqi Mubarok outdoors",
  },
  {
    src: profileFace3,
    alt: "Smiling portrait of Achmad Rizqi Mubarok outdoors",
  },
  {
    src: profileFace9,
    alt: "Creative portrait of Achmad Rizqi Mubarok in dramatic red light",
  },
] as const;

const HeroSection = ({ settings }: HeroSectionProps) => {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLButtonElement>(null);
  const [activePortrait, setActivePortrait] = useState(0);
  const [cardPressed, setCardPressed] = useState(false);

  const updateCardTilt = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (reduceMotion || event.pointerType !== "mouse" || !cardRef.current) return;
    const bounds = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    cardRef.current.style.setProperty("--tilt-x", `${y * -7}deg`);
    cardRef.current.style.setProperty("--tilt-y", `${x * 9}deg`);
  };

  const resetCardTilt = () => {
    cardRef.current?.style.setProperty("--tilt-x", "0deg");
    cardRef.current?.style.setProperty("--tilt-y", "0deg");
  };

  const selectPortrait = (index: number) => {
    setActivePortrait(index);
  };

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
          <div className="portrait-stage mx-auto px-2 py-10 sm:px-5 sm:py-12">
            <div className="lanyard-cord" aria-hidden="true">
              <span />
              <span />
            </div>
            <div className="lanyard-clips" aria-hidden="true">
              <span />
              <span />
            </div>

            <motion.div
              drag={reduceMotion ? false : "y"}
              dragConstraints={{ top: -54, bottom: 54 }}
              dragElastic={0.16}
              whileDrag={{ scale: 1.035, rotateZ: 1.2 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="portrait-card-wrap"
            >
              <button
                ref={cardRef}
                type="button"
                className="portrait-card"
                aria-label={`${cardPressed ? "Close" : "Open"} portrait details for ${settings.displayName}`}
                aria-expanded={cardPressed}
                onPointerMove={updateCardTilt}
                onPointerLeave={resetCardTilt}
                onClick={() => setCardPressed((pressed) => !pressed)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight") {
                    event.preventDefault();
                    selectPortrait((activePortrait + 1) % portraitGallery.length);
                  }
                  if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    selectPortrait((activePortrait - 1 + portraitGallery.length) % portraitGallery.length);
                  }
                }}
              >
                <span className="portrait-card-topline">
                  <span>PORTFOLIO ID</span>
                  <span>07 / 24</span>
                </span>
                <span className="portrait-card-photo">
                  <img
                    src={activePortrait === 0 && settings.profileImageUrl ? settings.profileImageUrl : portraitGallery[activePortrait].src}
                    alt={activePortrait === 0 && settings.profileImageUrl ? (settings.profileImageAlt || `${settings.displayName} — ${settings.role}`) : portraitGallery[activePortrait].alt}
                    width={1080}
                    height={1920}
                    loading={activePortrait === 0 ? "eager" : "lazy"}
                    ref={(image) => {
                      if (image) {
                        image.setAttribute("fetchpriority", activePortrait === 0 ? "high" : "auto");
                      }
                    }}
                  />
                </span>
                <span className="portrait-card-footer">
                  <span>
                    <strong>{settings.displayName}</strong>
                    <small>{settings.role}</small>
                  </span>
                  <span className="portrait-card-mark" aria-hidden="true">P/07</span>
                </span>
              </button>
            </motion.div>

            {cardPressed && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="portrait-detail"
                role="status"
              >
                {settings.location} <span aria-hidden="true">·</span> Available for thoughtful builds
              </motion.div>
            )}

            <div className="portrait-gallery" aria-label="Profile photo gallery">
              {portraitGallery.map((portrait, index) => (
                <button
                  key={portrait.src}
                  type="button"
                  className={index === activePortrait ? "portrait-thumbnail is-active" : "portrait-thumbnail"}
                  aria-label={`Show portrait ${index + 1} of ${portraitGallery.length}`}
                  aria-pressed={index === activePortrait}
                  onClick={() => selectPortrait(index)}
                >
                  <img
                    src={portrait.src}
                    alt=""
                    width={108}
                    height={192}
                    loading="lazy"
                  />
                </button>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.85 }}
              className="portrait-float-note"
            >
              <ArrowDown size={15} aria-hidden="true" />
              <span>Drag the card</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
