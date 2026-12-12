import { defineConfig } from "@playwright/test";

const localURL = "http://127.0.0.1:3217";
const deploymentURL = process.env.PLAYWRIGHT_BASE_URL;

export default defineConfig({
  testDir: "./tests/browser",
  fullyParallel: true,
  workers: 2,
  retries: 0,
  use: {
    baseURL: deploymentURL || localURL,
    browserName: "chromium",
    storageState: deploymentURL ? process.env.PLAYWRIGHT_STORAGE_STATE : undefined,
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined },
  },
  webServer: deploymentURL ? undefined : {
    command: "npm run start -- --hostname 127.0.0.1 --port 3217",
    url: localURL,
    reuseExistingServer: false,
  },
});
