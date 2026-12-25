import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SiteLayout from "@/components/layout/SiteLayout";
import { usePortfolioContent } from "@/features/portfolio-content/use-portfolio-content";
import { projectNotesReadModel } from "@/features/portfolio-content/projections";
import { applyPageMetadata } from "@/lib/document-meta";

const NotesPage = () => {
  const contentState = usePortfolioContent();
  const { data } = contentState;
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTopic = searchParams.get("topic") ?? "";

  const archive = useMemo(
    () => projectNotesReadModel(data.notes, activeTopic),
    [activeTopic, data.notes],
  );

  useEffect(() => {
    applyPageMetadata({
      title: `Engineering Notes | ${data.settings.displayName}`,
      description:
        data.settings.notesDescription ??
        "Technical architecture notes and implementation lessons from Pacoel.dev.",
    });
  }, [data.settings.displayName, data.settings.notesDescription]);

  const setTopic = (topic: string) => {
    const next = new URLSearchParams(searchParams);
    if (topic) next.set("topic", topic);
    else next.delete("topic");
    setSearchParams(next, { replace: true });
  };

  return (
    <SiteLayout contentState={contentState}>
      <section className="monograph-container py-12 sm:py-16 lg:py-20">
        <div className="border-b border-border pb-8">
          <p className="section-index">ARCHIVE / ENGINEERING NOTES</p>
          <h1 className="display-hero mt-3 max-w-3xl text-foreground">
            {data.settings.notesHeading ?? "Engineering notes and architecture logs."}
          </h1>
          <p className="mt-4 max-w-[62ch] text-base text-secondary-foreground">
            {data.settings.notesDescription ??
              "Short technical write-ups covering schema boundaries, SME web architecture, and practical lessons."}
          </p>
        </div>

        {archive.topics.length > 0 && (
          <div role="group" aria-label="Filter notes by topic" className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={!activeTopic}
              onClick={() => setTopic("")}
              className={`min-h-[44px] rounded-full border px-4 text-xs font-semibold transition-colors ${
                !activeTopic
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border-strong bg-surface text-secondary-foreground hover:border-foreground hover:text-foreground"
              }`}
            >
              All topics ({archive.totalCount})
            </button>
            {archive.topics.map((topic) => {
              const selected = activeTopic.toLowerCase() === topic.toLowerCase();
              return (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setTopic(selected ? "" : topic)}
                  className={`min-h-[44px] rounded-full border px-4 text-xs font-semibold transition-colors ${
                    selected
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border-strong bg-surface text-secondary-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        )}

        {archive.items.length > 0 ? (
          <div className="mt-8 divide-y divide-border border-y border-border">
            {archive.items.map((note) => (
              <article
                key={note.slug}
                className="grid gap-4 py-7 md:grid-cols-[10rem_1fr_auto] md:items-baseline md:gap-8"
              >
                <div className="font-mono text-xs text-muted-foreground tabular-nums">
                  <time dateTime={note.publishedAt}>{note.formattedDate}</time>
                  <p className="mt-1">{note.readingMinutes} min read</p>
                </div>

                <div className="min-w-0">
                  <h2 className="font-display text-3xl text-foreground">
                    <Link to={`/notes/${note.slug}`} className="hover:text-accent">
                      {note.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 max-w-[64ch] text-base leading-relaxed text-secondary-foreground">
                    {note.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {note.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-sm border border-border bg-subtle px-2.5 py-0.5 font-mono text-xs text-foreground"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <Link to={`/notes/${note.slug}`} className="btn-secondary shrink-0">
                  Read note
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div
            role="status"
            className="mt-8 rounded-lg border border-border bg-surface p-8 text-sm text-secondary-foreground"
          >
            <p className="font-semibold text-foreground">
              {archive.hasActiveFilter
                ? `No notes found for topic "${activeTopic}".`
                : "No engineering notes are currently published."}
            </p>
            {archive.hasActiveFilter && (
              <button type="button" onClick={() => setTopic("")} className="btn-secondary mt-4">
                Show all notes
              </button>
            )}
          </div>
        )}
      </section>
    </SiteLayout>
  );
};

export default NotesPage;
