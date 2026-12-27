import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const sections = ["Projects", "Experience", "About", "Stack", "Contact"];
let errors: string[] = [];

/** Scrolls through the page so every section has faded in and lazy images have loaded. */
async function revealAll(page: Page) {
  for (const section of await page.locator("main > section[aria-labelledby]").all()) {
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
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Getachew Abebe");
  await revealAll(page);
  for (const name of sections) {
    await expect(page.getByRole("heading", { level: 2, name, exact: true })).toBeVisible();
  }
});

test("content is in the HTML before JavaScript runs", async ({ request }) => {
  const html = await (await request.get("./")).text();
  expect(html).toContain("Building intelligent systems for finance");
  expect(html).toContain("Document Intelligence Refinery");
  expect(html).toContain("Relevance Lab");
  expect(html).toContain('href="mailto:gechachin@gmail.com"');
});

for (const failure of ["is off", "fails to load"]) {
  test(`every section appears when JavaScript ${failure}`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: failure !== "is off", baseURL });
    const page = await context.newPage();
    await page.route("**/*.js", (route) => route.abort());
    await page.goto("./");
    await expect(page.locator("main > section[aria-labelledby] > div")).toHaveCount(5);
    await revealAll(page);
    await context.close();
  });
}

test("every section is printed without scrolling first", async ({ page }) => {
  await page.emulateMedia({ media: "print" });
  const content = page.locator("main > section[aria-labelledby] > div");
  await expect(content).toHaveCount(5);
  for (const section of await content.all()) await expect(section).toHaveCSS("opacity", "1");
});

test("current fraud and platform work comes first in Projects", async ({ page }) => {
  const titles = await page.locator("#projects article > h3").allTextContents();
  expect(titles.slice(0, 2)).toEqual(["Real-time fraud detection", "Agentic platform assistant"]);
});

test("navigation links scroll to their sections", async ({ page, isMobile }) => {
  for (const name of sections) {
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("navigation").getByRole("link", { name, exact: true }).click();
    await expect(page.getByRole("heading", { level: 2, name, exact: true })).toBeInViewport();
  }
});

test("the navigation marks the section in view", async ({ page, isMobile }) => {
  test.skip(isMobile, "the phone menu closes after each choice");
  const link = page.getByRole("navigation").getByRole("link", { name: "Experience" });
  await expect(link).not.toHaveAttribute("aria-current");
  await link.click();
  await expect(link).toHaveAttribute("aria-current", "location");
});

test("a case study opens, passes accessibility checks and closes", async ({ page }) => {
  await revealAll(page);
  const open = page.getByRole("button", { name: "Read case study for Contract Assistant AI" });
  const dialog = page.getByRole("dialog", { name: "Contract Assistant AI" });
  await expect(dialog).toBeHidden();

  await open.click();
  await expect(dialog.getByText("Problem", { exact: true })).toBeVisible();
  await expect(dialog.getByRole("list", { name: "How it works" }).getByRole("listitem")).toHaveCount(5);
  const results = await new AxeBuilder({ page })
    .include("dialog[open]")
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(open).toBeFocused();

  await open.click();
  await dialog.getByRole("button", { name: "Close case study" }).click();
  await expect(dialog).toBeHidden();
});

test("Experience and the footer link to the online CV", async ({ page }) => {
  const url = "https://getachewabebe.github.io/Curriculum_Vitae/";
  await expect(page.locator("#experience").getByRole("link", { name: /^See the full CV/ })).toHaveAttribute(
    "href",
    url,
  );
  await expect(page.getByRole("contentinfo").getByRole("link", { name: /^Online CV/ })).toHaveAttribute(
    "href",
    url,
  );
});

test("the email address can be copied", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy address" }).click();
  await expect(page.getByRole("status")).toHaveText("Email address copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("gechachin@gmail.com");
});

test("the link preview image exists at its published address", async ({ page, request }) => {
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(image).toContain("https://getachewabebe.github.io/Portfolio/");
  const response = await request.get(image!.replace("https://getachewabebe.github.io/Portfolio/", "./"));
  expect(response.headers()["content-type"]).toBe("image/png");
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
  for (const section of ["#home", "#contact"]) {
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.locator(section).getByRole("link", { name: "Download CV" }).click(),
    ]);
    expect(download.suggestedFilename()).toBe("Getachew_Abebe_CV.pdf");
    expect(await download.failure()).toBeNull();
  }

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
