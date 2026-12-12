import { describe, expect, it } from "vitest";
import { buildContactMailto, validateContactDraft } from "./contact-draft";

describe("contact email draft", () => {
  it("encodes a validated message for the visitor's email client", () => {
    const url = buildContactMailto("owner@example.com", {
      name: "  Alex Example  ",
      email: "alex@example.com",
      message: "  I'd like to discuss a project.  ",
    });

    expect(url).toMatch(/^mailto:owner@example\.com\?subject=/);
    expect(decodeURIComponent(url)).toContain("Name: Alex Example");
    expect(decodeURIComponent(url)).toContain("I'd like to discuss a project.");
  });

  it("rejects whitespace-only names and messages after trimming", () => {
    expect(validateContactDraft({
      name: "   ",
      email: "alex@example.com",
      message: "          ",
    }).success).toBe(false);
  });

  it("rejects malformed or oversized email addresses", () => {
    expect(validateContactDraft({
      name: "Alex",
      email: "not-an-email",
      message: "A message long enough to pass.",
    }).success).toBe(false);
  });
});
