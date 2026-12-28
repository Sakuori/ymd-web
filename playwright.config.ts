import { defineConfig } from "@playwright/test";

// The tests run against the built site (dist/), served the way GitHub Pages does.
const port = 4322;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "dot",
  use: { baseURL: `http://127.0.0.1:${port}`, trace: "retain-on-failure" },
  webServer: {
    command: "node tests/server.mjs",
    env: { PORT: String(port) },
    port,
    reuseExistingServer: !process.env.CI,
  },
});
