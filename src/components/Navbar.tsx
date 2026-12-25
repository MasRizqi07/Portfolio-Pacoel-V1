import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "@/lib/theme-context";

interface NavbarProps {
  onOpenPalette: () => void;
}

const primaryLinks = [
  { label: "Overview", to: "/", match: (pathname: string) => pathname === "/" },
  { label: "Case Studies", to: "/projects", match: (pathname: string) => pathname.startsWith("/projects") },
  { label: "Notes", to: "/notes", match: (pathname: string) => pathname.startsWith("/notes") },
  { label: "Contact", to: "/#contact", match: () => false },
] as const;

const Navbar = ({ onOpenPalette }: NavbarProps) => {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        menuButtonRef.current?.focus();
      }
      wasOpenRef.current = false;
      return;
    }
    wasOpenRef.current = true;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-colors duration-200 ${
        scrolled
          ? "sticky-header-scrolled border-border"
          : "border-transparent bg-background"
      }`}
    >
      <div className="monograph-container flex min-h-[68px] items-center justify-between gap-3">
        <Link
          to="/"
          aria-label="Pacoel.dev home"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-base font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-sm border border-border-strong bg-surface font-mono text-xs font-medium text-foreground"
          >
            P.
          </span>
          <span>
            Pacoel<span className="text-accent">.dev</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {primaryLinks.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.label}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex min-h-[44px] items-center px-3.5 text-sm transition-colors duration-150 ${
                  active
                    ? "font-semibold text-foreground"
                    : "font-medium text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-1.5 h-[2px] bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick navigation (Ctrl+K)"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-3 text-xs font-medium text-secondary-foreground transition-colors duration-150 hover:border-foreground hover:text-foreground"
          >
            <Search size={15} aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden rounded-sm border border-border bg-subtle px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground lg:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={theme === "dark"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-border-strong bg-surface text-foreground transition-colors duration-150 hover:border-foreground hover:bg-subtle"
          >
            {theme === "dark" ? (
              <Sun size={17} aria-hidden="true" />
            ) : (
              <Moon size={17} aria-hidden="true" />
            )}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 text-xs font-semibold text-foreground transition-colors duration-150 hover:bg-subtle md:hidden"
          >
            {isOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            <span>{isOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-surface shadow-overlay md:hidden"
        >
          <nav aria-label="Mobile navigation" className="monograph-container flex flex-col gap-1 py-4">
            {primaryLinks.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`flex min-h-[48px] items-center justify-between rounded-md px-4 text-base transition-colors ${
                    active
                      ? "bg-subtle font-semibold text-foreground"
                      : "font-medium text-secondary-foreground hover:bg-subtle hover:text-foreground"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="font-mono text-xs uppercase tracking-wider text-accent">
                      Current
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="mt-2 border-t border-border pt-3">
              <Link
                to="/#contact"
                onClick={() => setIsOpen(false)}
                className="btn-primary w-full"
              >
                Start a project inquiry
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
