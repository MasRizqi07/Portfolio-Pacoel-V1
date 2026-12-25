import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "@/App";
import ProjectsSection from "@/components/ProjectsSection";
import TechStackSection from "@/components/TechStackSection";
import ExperienceSection from "@/components/ExperienceSection";
import NotesPreviewSection from "@/components/NotesPreviewSection";
import { defaultPortfolioContent } from "@/content/portfolio-defaults";

describe("portfolio application", () => {
  it("renders CMS-driven hero, primary monograph sections, and verified Warkop project", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: defaultPortfolioContent.settings.heroHeadline }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: defaultPortfolioContent.settings.projectsHeading }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: defaultPortfolioContent.settings.contactHeading }),
    ).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: "Warkop Ya'reh Digital Platform" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Warkop Ya'reh.*source repository/i })).toHaveAttribute(
      "href",
      "https://github.com/MasRizqi07/warkop-yareh",
    );
    expect(screen.getByRole("link", { name: /Warkop Ya'reh.*admin preview.*sign-in required/i })).toHaveAttribute(
      "href",
      "https://warkop-yareh-admin.vercel.app/",
    );
    expect(screen.queryByText("E-Commerce Platform")).not.toBeInTheDocument();
  });

  it("switches portraits manually and opens/closes the portrait lightbox with Escape", () => {
    render(<App />);

    const studioButton = screen.getByRole("button", { name: "Show Studio frame" });
    fireEvent.click(studioButton);
    expect(studioButton).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: "Inspect portrait in full view" }));
    expect(screen.getByRole("dialog", { name: /Portrait viewer/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: /Portrait viewer/i })).not.toBeInTheDocument();
  });

  it("toggles between light and dark mode on the document root", () => {
    render(<App />);

    const toggle = screen.getByRole("button", { name: /Switch to (dark|light) mode/i });
    const initialDark = document.documentElement.classList.contains("dark");
    fireEvent.click(toggle);
    expect(document.documentElement.classList.contains("dark")).toBe(!initialDark);
  });

  it("opens and closes the command palette via button and Escape", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /Open quick navigation/i }));
    expect(screen.getByRole("dialog", { name: "Quick navigation and actions" })).toBeInTheDocument();

    const searchInput = screen.getByRole("textbox", { name: /Search pages, case studies/i });
    fireEvent.keyDown(searchInput, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: "Quick navigation and actions" })).not.toBeInTheDocument();
  });

  it("opens mobile navigation and closes it on Escape", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));
    expect(screen.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
  });

  it("shows accessible empty states when published collections have no entries", () => {
    render(
      <MemoryRouter>
        <ProjectsSection settings={defaultPortfolioContent.settings} projects={[]} />
        <TechStackSection settings={defaultPortfolioContent.settings} skillGroups={[]} projects={[]} />
        <ExperienceSection settings={defaultPortfolioContent.settings} experiences={[]} />
        <NotesPreviewSection settings={defaultPortfolioContent.settings} notes={[]} />
      </MemoryRouter>,
    );

    expect(screen.getByText("No projects are currently published.")).toBeInTheDocument();
    expect(screen.getByText("No skill groups are currently published.")).toBeInTheDocument();
    expect(screen.getByText("No experience entries are currently published.")).toBeInTheDocument();
    expect(screen.getByText("No engineering notes are currently published.")).toBeInTheDocument();
  });

  it("provides labelled, constrained contact fields with zero em dashes in default copy", () => {
    render(<App />);

    expect(screen.getByRole("textbox", { name: "Your name" })).toBeRequired();
    expect(screen.getByRole("textbox", { name: "Email address" })).toHaveAttribute("maxLength", "254");
    expect(screen.getByRole("textbox", { name: "Project scope or message" })).toHaveAttribute("minLength", "10");
    expect(JSON.stringify(defaultPortfolioContent)).not.toContain("\u2014");
  });
});
