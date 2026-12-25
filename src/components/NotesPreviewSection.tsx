import { Link } from "react-router-dom";
import type { SiteSettings } from "@/features/portfolio-content/content-types";
import type { NoteListItemProjection } from "@/features/portfolio-content/projections";

interface NotesPreviewSectionProps {
  settings: SiteSettings;
  notes: NoteListItemProjection[];
}

const NotesPreviewSection = ({ settings, notes }: NotesPreviewSectionProps) => {
  return (
    <section id="notes" aria-labelledby="notes-heading" className="section-band">
      <div className="monograph-container">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-index">06 / ENGINEERING NOTES</p>
            <h2 id="notes-heading" className="display-section mt-3 max-w-2xl text-foreground">
              {settings.notesHeading ?? "Engineering notes and architecture logs."}
            </h2>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <p className="max-w-md text-sm text-secondary-foreground md:text-right">
              {settings.notesDescription ??
                "Short technical write-ups covering schema boundaries, SME web architecture, and practical lessons."}
            </p>
            <Link
              to="/notes"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-accent underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
            >
              Browse all notes
            </Link>
          </div>
        </div>

        {notes.length > 0 ? (
          <div className="mt-10 divide-y divide-border border-y border-border">
            {notes.map((note) => (
              <article
                key={note.slug}
                className="grid gap-4 py-6 md:grid-cols-[9rem_1fr_auto] md:items-baseline md:gap-8"
              >
                <div className="font-mono text-xs text-muted-foreground tabular-nums">
                  <time dateTime={note.publishedAt}>{note.formattedDate}</time>
                  <p className="mt-1">{note.readingMinutes} min read</p>
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-2xl text-foreground">
                    <Link to={`/notes/${note.slug}`} className="transition-colors hover:text-accent">
                      {note.title}
                    </Link>
                  </h3>
                  <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-secondary-foreground">
                    {note.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {note.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-sm border border-border bg-subtle px-2 py-0.5 font-mono text-xs text-foreground"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/notes/${note.slug}`}
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  Read note
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div
            role="status"
            className="mt-8 rounded-lg border border-border bg-surface p-6 text-sm text-secondary-foreground"
          >
            <p className="font-semibold text-foreground">No engineering notes are currently published.</p>
            <p className="mt-1">Technical write-ups appear here once published in Sanity Studio.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default NotesPreviewSection;
