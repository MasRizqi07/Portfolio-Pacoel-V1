import { useEffect, useState, type ReactNode } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import type { PortfolioContentState } from "@/features/portfolio-content/use-portfolio-content";

interface SiteLayoutProps {
  contentState: PortfolioContentState;
  children: ReactNode;
}

const SiteLayout = ({ contentState, children }: SiteLayoutProps) => {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div id="top" className="flex min-h-dvh flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[60] rounded-md bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground focus:not-sr-only"
      >
        Skip to content
      </a>

      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      {contentState.status === "loading" && (
        <div role="status" className="border-b border-border bg-subtle py-2">
          <div className="monograph-container flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <RefreshCw size={13} className="animate-spin" aria-hidden="true" />
            <span>Syncing latest CMS entries. Verified saved content remains visible below.</span>
          </div>
        </div>
      )}

      {contentState.status === "error" && (
        <div role="alert" className="border-b border-border bg-subtle py-3">
          <div className="monograph-container flex flex-wrap items-center justify-between gap-3 text-sm text-foreground">
            <p className="flex items-center gap-2">
              <AlertCircle size={16} className="shrink-0 text-status-danger" aria-hidden="true" />
              <span>
                The latest portfolio content could not be loaded. Showing the saved version instead.
              </span>
            </p>
            {contentState.retry && (
              <button
                type="button"
                onClick={contentState.retry}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-foreground"
              >
                <RefreshCw size={13} aria-hidden="true" />
                <span>Retry sync</span>
              </button>
            )}
          </div>
        </div>
      )}

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer settings={contentState.data.settings} />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        content={contentState.data}
      />
    </div>
  );
};

export default SiteLayout;
