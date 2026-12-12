import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import TechStackSection from "@/components/TechStackSection";
import ProjectsSection from "@/components/ProjectsSection";
import PhilosophySection from "@/components/PhilosophySection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { usePortfolioContent } from "@/features/portfolio-content/use-portfolio-content";

const Index = () => {
  const { data, status } = usePortfolioContent();

  useEffect(() => {
    document.title = data.settings.metaTitle;

    const metadata = [
      { attribute: "name", key: "description", content: data.settings.metaDescription },
      { attribute: "property", key: "og:title", content: data.settings.metaTitle },
      { attribute: "property", key: "og:description", content: data.settings.metaDescription },
      { attribute: "name", key: "twitter:title", content: data.settings.metaTitle },
      { attribute: "name", key: "twitter:description", content: data.settings.metaDescription },
    ] as const;

    for (const item of metadata) {
      const selector = `meta[${item.attribute}="${item.key}"]`;
      let tag = document.head.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(item.attribute, item.key);
        document.head.append(tag);
      }
      tag.content = item.content;
    }
  }, [data.settings]);

  return (
    <div id="top" className="page-shell min-h-screen bg-background">
      <a href="#main-content" className="sr-only fixed left-4 top-4 z-[60] rounded-full bg-primary px-4 py-3 font-semibold text-primary-foreground focus:not-sr-only">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        {status === "loading" && (
          <p role="status" className="sr-only">
            Loading the latest portfolio content. The saved version remains visible.
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="mx-auto mt-24 max-w-3xl rounded-xl border border-border bg-card/80 px-5 py-3 text-sm text-muted-foreground">
            The latest portfolio content could not be loaded. Showing the saved version instead.
          </p>
        )}
        <HeroSection settings={data.settings} />
        <AboutSection settings={data.settings} />
        <TechStackSection settings={data.settings} skillGroups={data.skillGroups} />
        <ProjectsSection settings={data.settings} projects={data.projects} />
        <PhilosophySection settings={data.settings} />
        <ExperienceSection settings={data.settings} experiences={data.experiences} />
        <ContactSection settings={data.settings} />
      </main>
      <Footer settings={data.settings} />
    </div>
  );
};

export default Index;
