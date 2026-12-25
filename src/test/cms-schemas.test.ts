import { describe, expect, it } from "vitest";
import { defaultEngineeringNotes, defaultProjects } from "@/content/portfolio-defaults";
import { normalizePortfolioResponse, portfolioQuery } from "@/features/portfolio-content/portfolio-query";
import { engineeringNoteSchema, projectSchema, skillGroupSchema } from "@/features/portfolio-content/content-types";
import { orderField, visibleField } from "../../cms/schemas/shared";

describe("portfolio CMS content schemas", () => {
  it("rejects missing project titles and unsafe external URLs", () => {
    expect(projectSchema.safeParse({ ...defaultProjects[0], title: "" }).success).toBe(false);
    expect(projectSchema.safeParse({ ...defaultProjects[0], repositoryUrl: "javascript:alert(1)" }).success).toBe(false);
  });

  it("requires alternative text when project media is configured", () => {
    expect(projectSchema.safeParse({ ...defaultProjects[0], imageAssetId: "image-file-jpg" }).success).toBe(false);
  });

  it("rejects empty skill groups and invalid display ordering", () => {
    expect(
      skillGroupSchema.safeParse({
        title: "Empty",
        description: "No skills",
        skills: [],
        order: -1,
      }).success,
    ).toBe(false);
  });

  it("rejects invalid note publish dates and duplicate note slugs", () => {
    expect(
      engineeringNoteSchema.safeParse({
        ...defaultEngineeringNotes[0],
        publishedAt: "20-12-2026",
      }).success,
    ).toBe(false);

    expect(() =>
      normalizePortfolioResponse({
        settings: null,
        projects: [],
        experiences: [],
        skillGroups: [],
        notes: [defaultEngineeringNotes[0], defaultEngineeringNotes[0]],
      }),
    ).toThrow(/unique/i);
  });

  it("requires unique project slugs and filters unpublished records", () => {
    expect(() =>
      normalizePortfolioResponse({
        settings: null,
        projects: [defaultProjects[0], defaultProjects[0]],
        experiences: [],
        skillGroups: [],
      }),
    ).toThrow(/unique/i);
    expect(portfolioQuery).toContain("visible != false");
  });

  it("restricts visibility to a boolean and display order to a number", () => {
    expect(visibleField.type).toBe("boolean");
    expect(orderField.type).toBe("number");
  });
});
