import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "@/App";

vi.mock("@/features/portfolio-content/use-portfolio-content", async () => {
  const { defaultPortfolioContent } = await vi.importActual<typeof import("@/content/portfolio-defaults")>(
    "@/content/portfolio-defaults",
  );
  return {
    usePortfolioContent: () => ({
      status: "error" as const,
      data: defaultPortfolioContent,
      error: new Error("offline"),
    }),
  };
});

describe("CMS read failure state", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("keeps the saved portfolio visible and announces the service failure", () => {
    render(<App />);

    expect(screen.getByRole("alert")).toHaveTextContent(
      "The latest portfolio content could not be loaded. Showing the saved version instead.",
    );
    expect(screen.getByRole("heading", { name: "Warkop Ya'reh Digital Platform" })).toBeInTheDocument();
  });
});
