import { expect, test } from "@playwright/test";

test("renders verified content with zero console errors and zero overflow across viewports in both themes", async ({
  page,
}) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(err.message));

  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Software built for real operations, from architecture to interface." }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Warkop Ya'reh Digital Platform" })).toBeVisible();
  await expect(page.getByRole("link", { name: /admin preview.*sign-in required/i })).toBeVisible();

  // Verify no em dashes appear in rendered body text.
  const bodyText = await page.locator("body").innerText();
  expect(bodyText).not.toContain("\u2014");

  for (const mode of ["light", "dark"] as const) {
    if (mode === "dark") {
      await page.getByRole("button", { name: /Switch to dark mode/i }).click();
      await expect(page.locator("html")).toHaveClass(/dark/);
    }

    for (const width of [320, 390, 480, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const horizontalScroll = await page.evaluate(() => {
        const previousScrollY = window.scrollY;
        window.scrollTo({ left: Number.MAX_SAFE_INTEGER, top: previousScrollY });
        const offset = window.scrollX;
        window.scrollTo({ left: 0, top: previousScrollY });
        return offset;
      });
      expect(horizontalScroll, `horizontal overflow in ${mode} at ${width}px`).toBe(0);
    }
  }

  expect(consoleErrors, "browser console errors").toEqual([]);
  expect(pageErrors, "uncaught page errors").toEqual([]);
});

test("supports keyboard navigation, theme persistence, command palette, mobile drawer, and portrait lightbox", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveAttribute("href", "#main-content");

  // Mobile menu button meets >= 44x44px tap target and closes cleanly on Escape.
  const menuButton = page.getByRole("button", { name: "Open navigation menu" });
  const box = await menuButton.boundingBox();
  expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);

  await menuButton.click();
  await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");

  // Command palette opens with Ctrl+K and closes on Escape.
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog", { name: "Quick navigation and actions" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Quick navigation and actions" })).toBeHidden();

  // Portrait switcher and lightbox work end to end.
  await page.getByRole("button", { name: "Show Studio frame" }).click();
  await page.getByRole("button", { name: "Inspect portrait in full view" }).click();
  await expect(page.getByRole("dialog", { name: /Portrait viewer/i })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: /Portrait viewer/i })).toBeHidden();

  // Theme preference persists across reload.
  await page.getByRole("button", { name: /Switch to dark mode/i }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("navigates across case studies, engineering notes, filters, and styled 404 page", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  // Navigate to Case Studies archive and exercise search filter + reset.
  await page.getByRole("link", { name: "Case Studies" }).first().click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("heading", { name: "Warkop Ya'reh Digital Platform" })).toBeVisible();

  const searchInput = page.getByRole("searchbox", { name: "Search systems" });
  await searchInput.fill("does-not-exist-xyz");
  await expect(page.getByText("No case studies match the active filters.")).toBeVisible();
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page.getByRole("heading", { name: "Warkop Ya'reh Digital Platform" })).toBeVisible();

  // Open deep Case Study page.
  await page.getByRole("link", { name: "Open case study" }).click();
  await expect(page).toHaveURL(/\/projects\/warkop-yareh$/);
  await expect(page.getByRole("heading", { name: "Operational problem" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Trade-offs and rationale" })).toBeVisible();

  // Navigate to Engineering Notes archive and read an individual note.
  await page.getByRole("link", { name: "Notes" }).first().click();
  await expect(page).toHaveURL(/\/notes$/);
  await page.getByRole("link", { name: "Read note" }).first().click();
  await expect(page).toHaveURL(/\/notes\/[a-z0-9-]+$/);
  await expect(page.getByRole("link", { name: "Back to all engineering notes" })).toBeVisible();

  // Styled 404 route provides clean recovery back to overview.
  await page.goto("/missing-route-check");
  await expect(page.getByRole("heading", { name: "This route does not exist on Pacoel.dev." })).toBeVisible();
  await page.getByRole("link", { name: "Back to overview" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("exposes accessible contact validation and holds up under 200% text zoom without overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  // Verify 200% text resize (WCAG 1.4.4) causes zero horizontal overflow on narrow mobile viewport.
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  const zoomOverflow = await page.evaluate(() => {
    const previousScrollY = window.scrollY;
    window.scrollTo({ left: Number.MAX_SAFE_INTEGER, top: previousScrollY });
    const offset = window.scrollX;
    window.scrollTo({ left: 0, top: previousScrollY });
    return offset;
  });
  expect(zoomOverflow, "horizontal overflow at 200% text zoom on 390px viewport").toBe(0);

  await page.evaluate(() => {
    document.documentElement.style.fontSize = "";
  });

  const name = page.getByRole("textbox", { name: "Your name" });
  const email = page.getByRole("textbox", { name: "Email address" });
  const message = page.getByRole("textbox", { name: "Project scope or message" });

  await name.fill("A visitor");
  await email.fill("not-an-email");
  await message.fill("short");
  await page.getByRole("button", { name: "Open email draft" }).click();

  expect(await email.evaluate((element: HTMLInputElement) => element.checkValidity())).toBe(false);
  expect(await message.evaluate((element: HTMLTextAreaElement) => element.maxLength)).toBe(2000);
  await expect(page.getByText("Enter a valid email address.").first()).toBeVisible();
  await expect(page.getByText("Message must be at least 10 characters.")).toBeVisible();
  await expect(
    page.getByText("Submitting opens a prefilled draft in your email app. Nothing is stored on a server."),
  ).toBeVisible();
});
