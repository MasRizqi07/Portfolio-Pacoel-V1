import { describe, expect, it } from "vitest";
import { defaultPortfolioContent } from "@/content/portfolio-defaults";
import {
  estimateReadingMinutes,
  findNoteBySlug,
  findProjectBySlug,
  formatIsoDate,
  projectArchiveReadModel,
  projectHomeReadModel,
  projectNotesReadModel,
  projectSkillMatrix,
} from "./projections";

describe("portfolio read-model projections", () => {
  it("selects the featured flagship project and computes derived collection counts", () => {
    const home = projectHomeReadModel(defaultPortfolioContent);

    expect(home.featuredProject?.slug).toBe("warkop-yareh");
    expect(home.counts.projects).toBe(defaultPortfolioContent.projects.length);
    expect(home.counts.notes).toBe(defaultPortfolioContent.notes.length);
    expect(home.recentNotes.length).toBeGreaterThan(0);
  });

  it("filters projects by category, technology, and search query cleanly", () => {
    const filteredByTech = projectArchiveReadModel(defaultPortfolioContent.projects, {
      technology: "NestJS 11.2",
    });
    expect(filteredByTech.items).toHaveLength(1);
    expect(filteredByTech.hasActiveFilters).toBe(true);

    const noMatches = projectArchiveReadModel(defaultPortfolioContent.projects, {
      query: "nonexistent-stack-xyz",
    });
    expect(noMatches.items).toHaveLength(0);
    expect(noMatches.hasActiveFilters).toBe(true);
  });

  it("cross-references published skills against verified project technologies", () => {
    const matrix = projectSkillMatrix(
      defaultPortfolioContent.skillGroups,
      defaultPortfolioContent.projects,
    );
    const frontendGroup = matrix.find((group) => group.title === "Frontend & Interface");
    const nextEntry = frontendGroup?.entries.find((entry) => entry.name === "Next.js");

    expect(nextEntry?.matchedProjects).toEqual([
      { title: "Warkop Ya'reh Digital Platform", slug: "warkop-yareh" },
    ]);
  });

  it("sorts notes chronologically, estimates reading minutes, and resolves slugs", () => {
    const archive = projectNotesReadModel(defaultPortfolioContent.notes);
    expect(archive.items[0].publishedAt >= archive.items[1].publishedAt).toBe(true);
    expect(estimateReadingMinutes(["word ".repeat(450)])).toBe(3);
    expect(formatIsoDate("2026-12-20")).toBe("Dec 20, 2026");

    const foundNote = findNoteBySlug(defaultPortfolioContent.notes, "strict-zod-boundaries-sanity-react");
    expect(foundNote?.title).toContain("Zod");

    const foundProject = findProjectBySlug(defaultPortfolioContent.projects, "warkop-yareh");
    expect(foundProject.project?.slug).toBe("warkop-yareh");
    expect(foundProject.previous).toBeNull();
  });
});
