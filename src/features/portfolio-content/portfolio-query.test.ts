import { describe, expect, it } from "vitest";
import { getStudioConfiguration } from "../../../cms/configuration";
import { getSanityConfig } from "./sanity-client";
import { normalizePortfolioResponse } from "./portfolio-query";

describe("portfolio content boundary", () => {
  it("uses reviewed local profile settings when the CMS has no settings document", () => {
    const result = normalizePortfolioResponse({
      settings: null,
      projects: [],
      experiences: [],
      skillGroups: [],
    });

    expect(result.settings.displayName).toBe("Achmad Rizqi Mubarok");
    expect(result.projects).toEqual([]);
    expect(result.experiences).toEqual([]);
    expect(result.skillGroups).toEqual([]);
  });

  it("rejects malformed published records instead of rendering partial claims", () => {
    expect(() =>
      normalizePortfolioResponse({
        settings: null,
        projects: [{ title: "Incomplete project" }],
        experiences: [],
        skillGroups: [],
      }),
    ).toThrow(/invalid portfolio content/i);
  });

  it("only enables public reads when both public identifiers are valid", () => {
    expect(getSanityConfig({})).toBeNull();
    expect(
      getSanityConfig({
        VITE_SANITY_PROJECT_ID: "a1b2c3d4",
        VITE_SANITY_DATASET: "production",
      }),
    ).toEqual({ projectId: "a1b2c3d4", dataset: "production" });
    expect(() =>
      getSanityConfig({
        VITE_SANITY_PROJECT_ID: "not a project id",
        VITE_SANITY_DATASET: "production",
      }),
    ).toThrow(/invalid sanity/i);
    expect(() =>
      getSanityConfig({
        VITE_SANITY_PROJECT_ID: "a1b2c3d4",
      }),
    ).toThrow(/require both/i);
  });

  it("requires owner-provided Studio identifiers", () => {
    expect(() => getStudioConfiguration({})).toThrow(/requires SANITY_STUDIO_PROJECT_ID/);
    expect(
      getStudioConfiguration({
        SANITY_STUDIO_PROJECT_ID: "a1b2c3d4",
        SANITY_STUDIO_DATASET: "production",
      }),
    ).toEqual({ projectId: "a1b2c3d4", dataset: "production" });
  });
});
