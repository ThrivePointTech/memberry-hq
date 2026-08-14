import { test, expect } from '@playwright/test'
import { test as authedTest, expect as authedExpect } from './fixtures/auth'

test.describe('auth redirect', () => {
  test('unauthenticated visit to a protected route redirects to /login with a redirect param', async ({ page }) => {
    await page.goto('/dashboard')

    await expect(page).toHaveURL(/\/login\?redirect=%2Fdashboard/)
    await expect(page.getByRole('heading', { name: 'Memberry Internal' })).toBeVisible()
  })
})

authedTest.describe('auth redirect (authenticated)', () => {
  authedTest('an authenticated session can access a protected route directly', async ({ page }) => {
    await page.goto('/dashboard')

    await authedExpect(page).toHaveURL('/dashboard')
    await authedExpect(page.getByRole('heading', { name: 'Analytics Overview' })).toBeVisible()
  })
})
