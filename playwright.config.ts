import { defineConfig, devices } from '@playwright/test'

const APP_PORT = 3100
const MOCK_API_PORT = 4100
const baseURL = `http://localhost:${APP_PORT}`
const apiURL = `http://localhost:${MOCK_API_PORT}`

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: [
    {
      command: `node fixtures/mock-api-server.mts`,
      cwd: './e2e',
      port: MOCK_API_PORT,
      reuseExistingServer: !process.env.CI,
      env: {
        MOCK_API_PORT: String(MOCK_API_PORT),
      },
    },
    {
      command: `npx next dev -p ${APP_PORT}`,
      port: APP_PORT,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
      env: {
        NEXT_PUBLIC_API_URL: apiURL,
        AUTH_SECRET: 'e2e-test-auth-secret',
        AUTH_GOOGLE_ID: 'e2e-test-google-id',
        AUTH_GOOGLE_SECRET: 'e2e-test-google-secret',
        JWT_SECRET: 'e2e-test-jwt-secret',
      },
    },
  ],
})
