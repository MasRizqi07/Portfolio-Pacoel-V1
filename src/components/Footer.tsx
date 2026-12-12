import { ArrowUp } from "lucide-react";
import type { SiteSettings } from "@/features/portfolio-content/content-types";

interface FooterProps {
  settings: SiteSettings;
}

const Footer = ({ settings }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-5 pb-8 pt-2 sm:px-8">
      <div className="container-narrow flex flex-col gap-5 border-t border-border/70 py-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <a href="#top" className="w-fit font-display text-sm font-semibold text-foreground transition-colors hover:text-primary">
          Pacoel<span className="text-primary">.dev</span>
        </a>
        <span>© {currentYear} {settings.displayName}. Built with care.</span>
        <a href="#top" className="inline-flex w-fit items-center gap-1.5 transition-colors hover:text-primary">
          Back to top <ArrowUp size={13} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
