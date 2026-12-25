import { defineConfig, devices } from "@playwright/test";

// Served under /Portfolio/, as on GitHub Pages, so links that only work at a domain root fail the tests.
// Not Vite's default port 4173, so another project's preview server is never tested by mistake.
const baseURL = "http://localhost:4180/Portfolio/";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL, trace: "on-first-retry" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npx vite preview --base /Portfolio/ --port 4180 --strictPort",
    url: baseURL,
  },
});
