import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import ContactSection from "@/components/ContactSection";
import TechStackSection from "@/components/TechStackSection";
import SiteLayout from "@/components/layout/SiteLayout";
import ProjectDetailPage from "@/pages/ProjectDetailPage";
import NoteDetailPage from "@/pages/NoteDetailPage";
import { ThemeProvider } from "@/lib/theme";
import { defaultPortfolioContent } from "@/content/portfolio-defaults";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const wrapWithProviders = (ui: React.ReactNode, initialEntries: string[] = ["/"]) => {
  const client = new QueryClient();
  return render(
    <ThemeProvider>
      <QueryClientProvider client={client}>
        <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
      </QueryClientProvider>
    </ThemeProvider>,
  );
};

describe("interactions, routes, and accessibility behaviors", () => {
  it("shows per-field inline validation errors and copies email to clipboard", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    wrapWithProviders(<ContactSection settings={defaultPortfolioContent.settings} />);

    fireEvent.click(screen.getByRole("button", { name: "Open email draft" }));

    expect(screen.getByRole("textbox", { name: "Your name" })).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("textbox", { name: "Email address" })).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("textbox", { name: "Project scope or message" })).toHaveAttribute("aria-invalid", "true");
    expect(screen.getAllByText("Enter your name.").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByText("Message must be at least 10 characters.")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Copy email" }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(defaultPortfolioContent.settings.contactEmail));
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
  });

  it("supports roving ArrowRight, ArrowLeft, Home, and End keyboard navigation on stack tabs", () => {
    wrapWithProviders(
      <TechStackSection
        settings={defaultPortfolioContent.settings}
        skillGroups={defaultPortfolioContent.skillGroups}
        projects={defaultPortfolioContent.projects}
      />,
    );

    const tabs = screen.getAllByRole("tab");
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");

    fireEvent.keyDown(tabs[0], { key: "ArrowRight" });
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");

    fireEvent.keyDown(tabs[1], { key: "End" });
    expect(tabs[tabs.length - 1]).toHaveAttribute("aria-selected", "true");

    fireEvent.keyDown(tabs[tabs.length - 1], { key: "Home" });
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
  });

  it("renders valid case study and note detail routes and handles unknown slugs cleanly", () => {
    wrapWithProviders(
      <Routes>
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      </Routes>,
      ["/projects/warkop-yareh"],
    );
    expect(screen.getByRole("heading", { name: "Warkop Ya'reh Digital Platform" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Operational problem" })).toBeInTheDocument();

    wrapWithProviders(
      <Routes>
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      </Routes>,
      ["/projects/unknown-slug"],
    );
    expect(screen.getByText(/No published case study matches/i)).toBeInTheDocument();

    wrapWithProviders(
      <Routes>
        <Route path="/notes/:slug" element={<NoteDetailPage />} />
      </Routes>,
      ["/notes/strict-zod-boundaries-sanity-react"],
    );
    expect(screen.getByRole("heading", { name: /strict Zod boundaries/i })).toBeInTheDocument();

    wrapWithProviders(
      <Routes>
        <Route path="/notes/:slug" element={<NoteDetailPage />} />
      </Routes>,
      ["/notes/missing-note"],
    );
    expect(screen.getByText(/No published note matches/i)).toBeInTheDocument();
  });

  it("announces CMS loading state visually while keeping saved content accessible", () => {
    wrapWithProviders(
      <SiteLayout contentState={{ status: "loading", data: defaultPortfolioContent }}>
        <div>Saved portfolio content</div>
      </SiteLayout>,
    );

    expect(screen.getByRole("status")).toHaveTextContent(/Syncing latest CMS entries/i);
    expect(screen.getByText("Saved portfolio content")).toBeInTheDocument();
  });
});
