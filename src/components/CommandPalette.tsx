import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Copy, FileText, FolderKanban, Moon, Search, Sun, X } from "lucide-react";
import type { PortfolioContent } from "@/features/portfolio-content/content-types";
import { useTheme } from "@/lib/theme-context";
import { trapFocusOnTab } from "@/lib/focus-trap";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  content: PortfolioContent;
}

interface CommandItem {
  id: string;
  label: string;
  group: "Pages" | "Case Studies" | "Notes" | "Actions";
  hint?: string;
  run: () => void;
}

const CommandPalette = ({ open, onClose, content }: CommandPaletteProps) => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const items = useMemo<CommandItem[]>(() => {
    const go = (to: string) => {
      onClose();
      navigate(to);
    };

    const basePages: CommandItem[] = [
      { id: "page-home", label: "Overview", group: "Pages", hint: "/", run: () => go("/") },
      { id: "page-projects", label: "All Case Studies", group: "Pages", hint: "/projects", run: () => go("/projects") },
      { id: "page-notes", label: "Engineering Notes", group: "Pages", hint: "/notes", run: () => go("/notes") },
      { id: "section-capabilities", label: "Jump to Capabilities & Stack", group: "Pages", hint: "#tech", run: () => go("/#tech") },
      { id: "section-experience", label: "Jump to Track & Leadership", group: "Pages", hint: "#experience", run: () => go("/#experience") },
      { id: "section-contact", label: "Jump to Contact", group: "Pages", hint: "#contact", run: () => go("/#contact") },
    ];

    const projectItems: CommandItem[] = content.projects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.title,
      group: "Case Studies",
      hint: project.category,
      run: () => go(`/projects/${project.slug}`),
    }));

    const noteItems: CommandItem[] = content.notes.map((note) => ({
      id: `note-${note.slug}`,
      label: note.title,
      group: "Notes",
      hint: note.publishedAt,
      run: () => go(`/notes/${note.slug}`),
    }));

    const actions: CommandItem[] = [
      {
        id: "action-theme",
        label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
        group: "Actions",
        hint: "Theme",
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "action-copy-email",
        label: copied ? "Email copied to clipboard" : `Copy email (${content.settings.contactEmail})`,
        group: "Actions",
        hint: "Clipboard",
        run: () => {
          if (navigator.clipboard?.writeText) {
            void navigator.clipboard.writeText(content.settings.contactEmail).then(() => {
              setCopied(true);
              window.setTimeout(() => {
                setCopied(false);
                onClose();
              }, 600);
            });
          } else {
            onClose();
          }
        },
      },
    ];

    return [...basePages, ...projectItems, ...noteItems, ...actions];
  }, [content, copied, navigate, onClose, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const token = query.trim().toLowerCase();
    if (!token) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(token) ||
        item.group.toLowerCase().includes(token) ||
        (item.hint?.toLowerCase().includes(token) ?? false),
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    window.requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      previousFocusRef.current?.focus();
    };
  }, [open]);

  if (!open) return null;

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Tab") {
      trapFocusOnTab(event, dialogRef.current);
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (filtered.length > 0 ? (current + 1) % filtered.length : 0));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        filtered.length > 0 ? (current - 1 + filtered.length) % filtered.length : 0,
      );
      return;
    }
    if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-16 sm:pt-24"
      role="presentation"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation and actions"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
        className="w-full max-w-xl overflow-hidden rounded-lg border border-border-strong bg-surface shadow-overlay"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search size={18} className="shrink-0 text-muted-foreground" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            Search pages, case studies, notes, or actions
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pages, case studies, notes, or actions..."
            className="min-h-[44px] w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick navigation"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-subtle hover:text-foreground"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2" role="listbox" aria-label="Quick navigation results">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-muted-foreground">
              <p>No navigation items match &ldquo;{query}&rdquo;.</p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-3 text-sm font-semibold text-accent underline underline-offset-4"
              >
                Clear search
              </button>
            </div>
          ) : (
            filtered.map((item, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={item.run}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                    isSelected ? "bg-subtle text-foreground" : "text-secondary-foreground hover:bg-subtle"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {item.group === "Case Studies" && <FolderKanban size={15} className="shrink-0 text-accent" aria-hidden="true" />}
                    {item.group === "Notes" && <FileText size={15} className="shrink-0 text-accent" aria-hidden="true" />}
                    {item.id === "action-theme" &&
                      (theme === "dark" ? (
                        <Sun size={15} className="shrink-0 text-accent" aria-hidden="true" />
                      ) : (
                        <Moon size={15} className="shrink-0 text-accent" aria-hidden="true" />
                      ))}
                    {item.id === "action-copy-email" &&
                      (copied ? (
                        <Check size={15} className="shrink-0 text-status-live" aria-hidden="true" />
                      ) : (
                        <Copy size={15} className="shrink-0 text-accent" aria-hidden="true" />
                      ))}
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    {item.hint ?? item.group}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-subtle px-4 py-2 font-mono text-[11px] text-muted-foreground">
          <span>Arrows to move, Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
