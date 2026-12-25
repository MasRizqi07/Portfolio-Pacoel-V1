import { useEffect, useMemo } from "react";
import SiteLayout from "@/components/layout/SiteLayout";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import TechStackSection from "@/components/TechStackSection";
import PhilosophySection from "@/components/PhilosophySection";
import ExperienceSection from "@/components/ExperienceSection";
import NotesPreviewSection from "@/components/NotesPreviewSection";
import ContactSection from "@/components/ContactSection";
import SectionRail from "@/components/SectionRail";
import { usePortfolioContent } from "@/features/portfolio-content/use-portfolio-content";
import { projectHomeReadModel } from "@/features/portfolio-content/projections";
import { applyPageMetadata } from "@/lib/document-meta";

const Index = () => {
  const contentState = usePortfolioContent();
  const { data } = contentState;
  const homeModel = useMemo(() => projectHomeReadModel(data), [data]);

  useEffect(() => {
    applyPageMetadata({
      title: data.settings.metaTitle,
      description: data.settings.metaDescription,
    });
  }, [data.settings.metaDescription, data.settings.metaTitle]);

  return (
    <SiteLayout contentState={contentState}>
      <HeroSection
        settings={data.settings}
        projectCount={homeModel.counts.projects}
        noteCount={homeModel.counts.notes}
      />
      <ProjectsSection settings={data.settings} projects={data.projects} />
      <AboutSection settings={data.settings} />
      <TechStackSection
        settings={data.settings}
        skillGroups={data.skillGroups}
        projects={data.projects}
      />
      <PhilosophySection settings={data.settings} />
      <ExperienceSection settings={data.settings} experiences={homeModel.experiences} />
      <NotesPreviewSection settings={data.settings} notes={homeModel.recentNotes} />
      <ContactSection settings={data.settings} />
      <SectionRail />
    </SiteLayout>
  );
};

export default Index;
