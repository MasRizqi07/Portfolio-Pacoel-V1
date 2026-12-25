import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SiteLayout from "@/components/layout/SiteLayout";
import { usePortfolioContent } from "@/features/portfolio-content/use-portfolio-content";
import { findNoteBySlug } from "@/features/portfolio-content/projections";
import { applyPageMetadata } from "@/lib/document-meta";

const NoteDetailPage = () => {
  const { slug } = useParams();
  const contentState = usePortfolioContent();
  const { data } = contentState;

  const note = useMemo(() => findNoteBySlug(data.notes, slug), [data.notes, slug]);

  useEffect(() => {
    if (note) {
      applyPageMetadata({
        title: `${note.title} | Notes | Pacoel.dev`,
        description: note.summary,
      });
    } else {
      applyPageMetadata({
        title: "Note Not Found | Pacoel.dev",
        description: "The requested engineering note could not be found.",
      });
    }
  }, [note]);

  return (
    <SiteLayout contentState={contentState}>
      <article className="monograph-container py-12 sm:py-16 lg:py-20">
        <Link
          to="/notes"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-secondary-foreground hover:text-foreground"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to all engineering notes</span>
        </Link>

        {!note ? (
          <div className="mt-8 rounded-lg border border-border bg-surface p-8">
            <p className="section-index">NOTE NOT FOUND</p>
            <h1 className="display-section mt-3 text-foreground">
              No published note matches &ldquo;{slug}&rdquo;.
            </h1>
            <div className="mt-6">
              <Link to="/notes" className="btn-primary">
                Browse engineering notes
              </Link>
            </div>
          </div>
        ) : (
          <div className="mx-auto mt-8 max-w-3xl">
            <header className="border-b border-border pb-8">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground tabular-nums">
                <time dateTime={note.publishedAt}>{note.formattedDate}</time>
                <span>&middot;</span>
                <span>{note.readingMinutes} min read</span>
              </div>

              <h1 className="display-hero mt-4 text-foreground">{note.title}</h1>
              <p className="mt-4 text-lg leading-relaxed text-secondary-foreground">{note.summary}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {note.topics.map((topic) => (
                  <Link
                    key={topic}
                    to={`/notes?topic=${encodeURIComponent(topic)}`}
                    className="rounded-sm border border-border bg-subtle px-2.5 py-1 font-mono text-xs text-foreground hover:border-foreground"
                  >
                    {topic}
                  </Link>
                ))}
              </div>
            </header>

            <div className="editorial-prose mt-10">
              {note.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <footer className="mt-12 border-t border-border pt-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-secondary-foreground">
                  Written by <strong className="font-semibold text-foreground">{data.settings.displayName}</strong>
                </p>
                <Link to="/#contact" className="btn-secondary">
                  Send feedback or questions
                </Link>
              </div>
            </footer>
          </div>
        )}
      </article>
    </SiteLayout>
  );
};

export default NoteDetailPage;
