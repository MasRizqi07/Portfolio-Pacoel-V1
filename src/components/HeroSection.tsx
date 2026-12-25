import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, Expand, MapPin, X } from "lucide-react";
import profileNightHero from "@/assets/portraits/profile-night-hero.webp";
import profileNight1 from "@/assets/portraits/profile-night-1.webp";
import profileNight2 from "@/assets/portraits/profile-night-2.webp";
import profileNight3 from "@/assets/portraits/profile-night-3.webp";
import profileFace1 from "@/assets/portraits/profile-face-1.webp";
import profileFace9 from "@/assets/portraits/profile-face-9.webp";
import type { SiteSettings } from "@/features/portfolio-content/content-types";
import { trapFocusOnTab } from "@/lib/focus-trap";

interface HeroSectionProps {
  settings: SiteSettings;
  projectCount: number;
  noteCount: number;
}

interface PortraitFrame {
  src: string;
  label: string;
  alt: string;
}

const formatSurabayaTime = () => {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Jakarta",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
};

const HeroSection = ({ settings, projectCount, noteCount }: HeroSectionProps) => {
  const baseAlt = settings.profileImageAlt || `${settings.displayName}, ${settings.role}`;

  const portraits: PortraitFrame[] = [
    {
      src: settings.profileImageUrl ?? profileNightHero,
      label: "Evening portrait",
      alt: baseAlt,
    },
    { src: profileFace9, label: "Studio frame", alt: `${settings.displayName} studio portrait` },
    { src: profileNight1, label: "Surabaya night I", alt: `${settings.displayName} night portrait 1` },
    { src: profileNight2, label: "Surabaya night II", alt: `${settings.displayName} night portrait 2` },
    { src: profileNight3, label: "Surabaya night III", alt: `${settings.displayName} night portrait 3` },
    { src: profileFace1, label: "Close-up frame", alt: `${settings.displayName} close-up portrait` },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [localTime, setLocalTime] = useState(formatSurabayaTime);
  const inspectButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const wasLightboxOpenRef = useRef(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLocalTime(formatSurabayaTime());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) {
      if (wasLightboxOpenRef.current) {
        inspectButtonRef.current?.focus();
      }
      wasLightboxOpenRef.current = false;
      return;
    }
    wasLightboxOpenRef.current = true;
    window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        trapFocusOnTab(event, lightboxRef.current);
      } else if (event.key === "Escape") {
        setLightboxOpen(false);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((current) => (current + 1) % portraits.length);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((current) => (current - 1 + portraits.length) % portraits.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, portraits.length]);

  const activePortrait = portraits[activeIndex] ?? portraits[0];

  return (
    <section aria-labelledby="hero-heading" className="pb-14 pt-8 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
      <div className="monograph-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-7 lg:pt-4"
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-4 font-mono text-xs text-muted-foreground">
              <span className="text-foreground">01 / PROFILE</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} aria-hidden="true" className="text-accent" />
                <span>{settings.location}</span>
              </span>
              {localTime && (
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock size={13} aria-hidden="true" />
                  <span>{localTime} WIB</span>
                </span>
              )}
            </div>

            {settings.availabilityStatus && (
              <p className="mt-5 flex items-center gap-2 text-sm font-medium text-status-live">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-status-live" />
                <span>{settings.availabilityStatus}</span>
              </p>
            )}

            <h1 id="hero-heading" className="display-hero mt-5 text-foreground">
              {settings.heroHeadline}
            </h1>

            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-secondary-foreground sm:text-lg">
              {settings.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                {settings.heroPrimaryCta ?? "Read case studies"}
              </a>
              <a href="#contact" className="btn-secondary">
                {settings.heroSecondaryCta ?? "Start a project inquiry"}
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-xs text-muted-foreground">PRIMARY FOCUS</dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  Full-Stack TypeScript &amp; SME Web Systems
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted-foreground">AFFILIATION</dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  ITATS Informatics &middot; HMIF Asakusa Chair
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-muted-foreground">PUBLISHED ARCHIVE</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-foreground tabular-nums">
                  {projectCount} {projectCount === 1 ? "case study" : "case studies"}, {noteCount}{" "}
                  {noteCount === 1 ? "note" : "notes"}
                </dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-5"
          >
            <figure className="rounded-lg border border-border bg-surface p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-subtle">
                <img
                  src={activePortrait.src}
                  alt={activePortrait.alt}
                  width={633}
                  height={791}
                  decoding="async"
                  ref={(node) => {
                    if (node) node.setAttribute("fetchpriority", "high");
                  }}
                  className="size-full object-cover object-[50%_24%]"
                />
                <button
                  ref={inspectButtonRef}
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Inspect portrait in full view"
                  className="absolute bottom-3 right-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 text-xs font-semibold text-foreground shadow-sm transition-colors hover:border-foreground hover:bg-subtle"
                >
                  <Expand size={14} aria-hidden="true" />
                  <span>Inspect</span>
                </button>
              </div>

              <figcaption className="mt-3 flex items-center justify-between gap-3 px-1">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">{settings.displayName}</p>
                  <p className="font-mono text-xs text-muted-foreground">{activePortrait.label}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(portraits.length).padStart(2, "0")}
                </span>
              </figcaption>

              <div
                role="group"
                aria-label="Select portrait frame"
                className="mt-3 grid grid-cols-6 gap-2 border-t border-border pt-3"
              >
                {portraits.map((frame, index) => {
                  const selected = index === activeIndex;
                  return (
                    <button
                      key={frame.label}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Show ${frame.label}`}
                      aria-pressed={selected}
                      className={`relative aspect-square min-h-[44px] w-full overflow-hidden rounded-sm border transition-colors ${
                        selected
                          ? "border-accent ring-2 ring-accent ring-offset-1 ring-offset-surface"
                          : "border-border opacity-75 hover:border-foreground hover:opacity-100"
                      }`}
                    >
                      <img
                        src={frame.src}
                        alt=""
                        width={96}
                        height={96}
                        decoding="async"
                        className="size-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            </figure>
          </motion.div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="presentation"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Portrait viewer: ${activePortrait.label}`}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg rounded-lg border border-border-strong bg-surface p-4 shadow-overlay"
          >
            <div className="flex items-center justify-between gap-3 pb-3">
              <p className="font-mono text-xs text-muted-foreground tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} / {String(portraits.length).padStart(2, "0")} &middot;{" "}
                {activePortrait.label}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close portrait viewer"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-border text-foreground hover:bg-subtle"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[4/5] w-full overflow-hidden rounded-md bg-subtle">
              <img
                src={activePortrait.src}
                alt={activePortrait.alt}
                width={633}
                height={791}
                className="size-full object-cover object-[50%_24%]"
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex((current) => (current - 1 + portraits.length) % portraits.length)}
                className="btn-secondary"
              >
                <ChevronLeft size={16} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((current) => (current + 1) % portraits.length)}
                className="btn-secondary"
              >
                <span>Next</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
