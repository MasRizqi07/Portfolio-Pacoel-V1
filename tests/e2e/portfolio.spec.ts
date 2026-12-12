import { expect, test } from "@playwright/test";

test("renders verified project content and keeps the site within supported viewports", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Building digital things that matter." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Warkop Ya'reh Digital Platform" })).toBeVisible();
  await expect(page.getByRole("link", { name: /admin preview.*sign-in required/i })).toBeVisible();

  for (const width of [320, 390, 480, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const horizontalScroll = await page.evaluate(() => {
      const previousScrollY = window.scrollY;
      window.scrollTo({ left: Number.MAX_SAFE_INTEGER, top: previousScrollY });
      const offset = window.scrollX;
      window.scrollTo({ left: 0, top: previousScrollY });
      return offset;
    });
    expect(horizontalScroll, `horizontal overflow at ${width}px`).toBe(0);
  }
});

test("supports keyboard navigation, Escape dismissal, and reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveAttribute("href", "#main-content");

  const menuButton = page.getByRole("button", { name: "Open navigation menu" });
  await menuButton.click();
  await expect(page.getByRole("button", { name: "Close navigation menu" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open navigation menu" })).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("heading", { name: "Building digital things that matter." })).toBeVisible();
});

test("exposes contact validation without sending visitor data", async ({ page }) => {
  await page.goto("/");
  const name = page.getByRole("textbox", { name: "Your name" });
  const email = page.getByRole("textbox", { name: "Email address" });
  const message = page.getByRole("textbox", { name: "What's on your mind?" });

  await name.fill("A visitor");
  await email.fill("not-an-email");
  await message.fill("A message long enough to pass the length limit.");
  expect(await email.evaluate((element: HTMLInputElement) => element.checkValidity())).toBe(false);
  expect(await message.evaluate((element: HTMLTextAreaElement) => element.maxLength)).toBe(2000);
  await expect(page.getByText("Your message opens in your email app — nothing is stored on this site.")).toBeVisible();
});
