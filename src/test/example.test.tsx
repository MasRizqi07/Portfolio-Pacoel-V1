import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "@/App";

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
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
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
});
