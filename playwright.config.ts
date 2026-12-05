import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/browser",
  timeout: 45000,
  use: {baseURL:"http://127.0.0.1:4173",browserName:"chromium",headless:true,channel:process.env.PLAYWRIGHT_CHANNEL||undefined},
  webServer:{command:"node scripts/serve-export.mjs out 4173",url:"http://127.0.0.1:4173",reuseExistingServer:false},
  reporter:"list",
});
