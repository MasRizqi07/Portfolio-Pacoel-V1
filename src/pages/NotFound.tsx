import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteLayout from "@/components/layout/SiteLayout";
import { usePortfolioContent } from "@/features/portfolio-content/use-portfolio-content";
import { applyPageMetadata } from "@/lib/document-meta";

const NotFound = () => {
  const contentState = usePortfolioContent();

  useEffect(() => {
    applyPageMetadata({
      title: "Page Not Found | Pacoel.dev",
      description: "The requested portfolio route could not be found.",
    });
  }, []);

  return (
    <SiteLayout contentState={contentState}>
      <section className="monograph-container py-24 sm:py-32">
        <p className="section-index">ERROR 404</p>
        <h1 className="display-hero mt-4 max-w-2xl text-foreground">
          This route does not exist on Pacoel.dev.
        </h1>
        <p className="mt-5 max-w-xl text-base text-secondary-foreground">
          The page may have moved or the URL slug may be misspelled. Return to the main overview or browse the published case studies archive.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn-primary">
            Back to overview
          </Link>
          <Link to="/projects" className="btn-secondary">
            Browse case studies
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
};

export default NotFound;
