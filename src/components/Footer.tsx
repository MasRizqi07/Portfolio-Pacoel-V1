import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import type { SiteSettings } from "@/features/portfolio-content/content-types";
import { getSocialIcon, isExternalHttpLink } from "@/lib/social-links";

interface FooterProps {
  settings: SiteSettings;
}

const Footer = ({ settings }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-auto border-t border-border bg-background pb-[max(2rem,env(safe-area-inset-bottom))] pt-10">
      <div className="monograph-container">
        <div className="grid gap-8 md:grid-cols-[1.2fr_auto_auto] md:items-center md:justify-between">
          <div>
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center text-base font-semibold tracking-tight text-foreground hover:text-accent"
            >
              Pacoel<span className="text-accent">.dev</span>
            </Link>
            <p className="mt-1 text-sm text-muted-foreground">
              {settings.displayName} ({settings.location})
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Link to="/" className="inline-flex min-h-[44px] items-center px-2.5 text-sm text-secondary-foreground hover:text-foreground">
              Overview
            </Link>
            <Link to="/projects" className="inline-flex min-h-[44px] items-center px-2.5 text-sm text-secondary-foreground hover:text-foreground">
              Case Studies
            </Link>
            <Link to="/notes" className="inline-flex min-h-[44px] items-center px-2.5 text-sm text-secondary-foreground hover:text-foreground">
              Notes
            </Link>
            <Link to="/#contact" className="inline-flex min-h-[44px] items-center px-2.5 text-sm text-secondary-foreground hover:text-foreground">
              Contact
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            {settings.socialLinks.map((social) => {
              const Icon = getSocialIcon(social.label);
              const isExternal = isExternalHttpLink(social.href);
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-border bg-surface text-secondary-foreground transition-colors hover:border-foreground hover:text-foreground"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              );
            })}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-surface px-3 text-xs font-medium text-secondary-foreground transition-colors hover:border-foreground hover:text-foreground"
            >
              <span>Top</span>
              <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {currentYear} {settings.displayName}. All verified work belongs to its respective repositories.</span>
          <span>React, TypeScript, Sanity CMS</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
