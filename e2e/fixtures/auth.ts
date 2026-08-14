import { test as base, expect } from '@playwright/test'

// The dashboard is gated purely on the presence of the `memberry_admin_token`
// cookie (see src/proxy.ts) — real login is Google Workspace SSO via
// next-auth, which we don't drive in e2e. Instead we seed the same cookie
// the app would set after a successful sign-in. The mock API server doesn't
// validate the token, so any non-empty value works.
export const ADMIN_TOKEN_COOKIE = 'memberry_admin_token'
export const TEST_ADMIN_TOKEN = 'e2e-test-admin-token'

export const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    await page.context().addCookies([
      {
        name: ADMIN_TOKEN_COOKIE,
        value: TEST_ADMIN_TOKEN,
        url: baseURL,
        httpOnly: true,
        sameSite: 'Lax',
      },
    ])
    await use(page)
  },
})

export { expect }
