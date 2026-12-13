import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "@/App";
import ProjectsSection from "@/components/ProjectsSection";
import TechStackSection from "@/components/TechStackSection";
import ExperienceSection from "@/components/ExperienceSection";
import { defaultPortfolioContent } from "@/content/portfolio-defaults";

describe("portfolio application", () => {
  it("renders the primary portfolio sections", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /building digital things that matter/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /ideas, shaped into digital experiences/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /let's make something meaningful/i })).toBeInTheDocument();
  });

  it("renders navigation and contact links", () => {
    render(<App />);

    expect(screen.getByRole("link", { name: "Pacoel.dev - back to top" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "GitHub" })).toHaveLength(2);
  });

  it("shows the verified Warkop project instead of sample portfolio claims", () => {
    render(<App />);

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
    expect(screen.queryByText("Task Management App")).not.toBeInTheDocument();
  });

  it("shows accessible empty states when published collections have no entries", () => {
    render(
      <>
        <ProjectsSection settings={defaultPortfolioContent.settings} projects={[]} />
        <TechStackSection settings={defaultPortfolioContent.settings} skillGroups={[]} />
        <ExperienceSection settings={defaultPortfolioContent.settings} experiences={[]} />
      </>,
    );

    expect(screen.getByText("No projects are currently published.")).toBeInTheDocument();
    expect(screen.getByText("No skill groups are currently published.")).toBeInTheDocument();
    expect(screen.getByText("No experience entries are currently published.")).toBeInTheDocument();
  });

  it("opens the mobile navigation and closes it after a selection", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));
    expect(screen.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("link", { name: "Start a conversation" }));
    expect(screen.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
  });

  it("provides labelled, constrained contact fields", () => {
    render(<App />);

    expect(screen.getByRole("textbox", { name: "Your name" })).toBeRequired();
    expect(screen.getByRole("textbox", { name: "Email address" })).toHaveAttribute("maxLength", "254");
    expect(screen.getByRole("textbox", { name: "What's on your mind?" })).toHaveAttribute("minLength", "10");
  });

  it("shows an interactive portrait gallery with all profile photos", () => {
    render(<App />);

    expect(screen.getByRole("button", { name: "Open portrait details for Achmad Rizqi Mubarok" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Show portrait \d+ of 8/ })).toHaveLength(8);

    fireEvent.click(screen.getByRole("button", { name: "Show portrait 8 of 8" }));
    expect(screen.getByRole("img", { name: /creative portrait/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Open portrait details for Achmad Rizqi Mubarok" }));
    expect(screen.getByRole("status")).toHaveTextContent("Surabaya, Indonesia");
  });
});
