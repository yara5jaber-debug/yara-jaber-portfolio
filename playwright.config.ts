import { existsSync } from 'node:fs'
import { defineConfig, devices } from '@playwright/test'

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const useSystemChrome = process.platform === 'win32' && existsSync(chromePath)
const existingServer = process.env.PLAYWRIGHT_BASE_URL
const baseURL = existingServer ?? 'http://127.0.0.1:3012'

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 45_000,
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL,
    trace: process.env.CI ? 'retain-on-failure' : 'off',
    ...(useSystemChrome ? { launchOptions: { executablePath: chromePath } } : {}),
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
  ],
  webServer: existingServer ? undefined : {
    command: 'node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3012',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 60_000,
  },
})
