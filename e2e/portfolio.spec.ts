import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const sections = ["About", "Stack", "Projects", "Experience", "Contact"];
let errors: string[] = [];

/** Scrolls through the page so every section has faded in and lazy images have loaded. */
async function revealAll(page: Page) {
  for (const section of await page.locator("main > section").all()) {
    await section.evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
    const content = section.locator("> div");
    await expect(content).toHaveCSS("opacity", "1");
  }
}

test.beforeEach(async ({ page }) => {
  errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("./");
});

test.afterEach(() => {
  expect(errors, "console errors").toEqual([]);
});

test("introduces Getachew and shows every section", async ({ page }) => {
  await expect(page).toHaveTitle("Getachew Abebe | AI Engineer");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Building Intelligent Systems");
  await revealAll(page);
  for (const name of [...sections, "Key results"]) {
    await expect(page.getByRole("heading", { level: 2, name, exact: true })).toBeVisible();
  }
});

test("content is in the HTML before JavaScript runs", async ({ request }) => {
  const html = await (await request.get("./")).text();
  expect(html).toContain("Building Intelligent Systems");
  expect(html).toContain("Document Intelligence Refinery");
  expect(html).toContain("Relevance Lab");
  expect(html).toContain('href="mailto:gechachin@gmail.com"');
});

test("every section is visible with JavaScript off", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("./");
  const content = page.locator("main > section:not(#home) > div");
  await expect(content).toHaveCount(6);
  for (const section of await content.all()) await expect(section).toHaveCSS("opacity", "1");
  await context.close();
});

test("navigation links scroll to their sections", async ({ page, isMobile }) => {
  for (const name of sections) {
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("navigation").getByRole("link", { name, exact: true }).click();
    await expect(page.getByRole("heading", { level: 2, name, exact: true })).toBeInViewport();
  }
});

test("the phone menu opens, and closes with Escape or a link", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phone only");
  const about = page.getByRole("navigation").getByRole("link", { name: "About" });
  await expect(about).toBeHidden();

  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(about).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(about).toBeHidden();

  await page.getByRole("button", { name: "Open menu" }).click();
  await about.click();
  await expect(about).toBeHidden();
});

test("the CV downloads and images load", async ({ page }) => {
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("link", { name: "Download CV" }).first().click(),
  ]);
  expect(download.suggestedFilename()).toBe("Getachew_Abebe_CV.pdf");
  expect(await download.failure()).toBeNull();

  await revealAll(page);
  for (const image of await page.getByRole("img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
});

test("nothing runs off the screen on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  // The body hides overflow, so measure the text and controls rather than the scroll width.
  const cutOff = await page
    .locator("main :is(h1, h2, h3, p, li, a, img), footer :is(p, a)")
    .evaluateAll((els) =>
      els
        .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
        .map((el) => el.outerHTML.slice(0, 80)),
    );
  expect(cutOff).toEqual([]);
});

test("no WCAG 2.2 AA violations", async ({ page }) => {
  await revealAll(page);
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
});
