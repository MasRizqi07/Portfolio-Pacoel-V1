import { useEffect, useState } from "react";

interface SectionItem {
  id: string;
  index: string;
  label: string;
}

const sections: readonly SectionItem[] = [
  { id: "top", index: "01", label: "Profile" },
  { id: "projects", index: "02", label: "Systems" },
  { id: "about", index: "03", label: "Approach" },
  { id: "tech", index: "04", label: "Stack" },
  { id: "experience", index: "05", label: "Track" },
  { id: "notes", index: "06", label: "Notes" },
  { id: "contact", index: "07", label: "Contact" },
];

const SectionRail = () => {
  const [activeId, setActiveId] = useState<string>("top");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observed = sections
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (observed.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    for (const node of observed) observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-1 rounded-md border border-border bg-surface p-1.5 shadow-sm 2xl:flex"
    >
      {sections.map((section) => {
        const active = activeId === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={active ? "location" : undefined}
            className={`flex min-h-[36px] items-center gap-2 rounded-sm px-2.5 font-mono text-[11px] transition-colors ${
              active
                ? "bg-subtle font-medium text-accent"
                : "text-muted-foreground hover:bg-subtle hover:text-foreground"
            }`}
          >
            <span className="tabular-nums">{section.index}</span>
            <span>{section.label}</span>
          </a>
        );
      })}
    </nav>
  );
};

export default SectionRail;
