import { test, expect } from './fixtures/auth'

test('dashboard renders the platform analytics overview', async ({ page }) => {
  await page.goto('/dashboard')

  await expect(page.getByRole('heading', { name: 'Analytics Overview' })).toBeVisible()
  await expect(page.getByText('Total Merchants')).toBeVisible()
  await expect(page.getByText('Active Subscriptions')).toBeVisible()
  await expect(page.getByText('Total Revenue')).toBeVisible()
  await expect(page.getByText('Monthly Revenue (Last 12 Months)')).toBeVisible()
})
