import { test, expect } from './fixtures/auth'
import { MERCHANT_ID } from './mock-data/fixtures.mts'

test('merchants list renders and links to merchant detail with a Staff card', async ({ page }) => {
  await page.goto('/merchants')

  await expect(page.getByRole('heading', { name: 'Merchants' })).toBeVisible()
  const row = page.getByRole('link', { name: 'Sunrise Cafe' })
  await expect(row).toBeVisible()

  await row.click()

  await expect(page).toHaveURL(`/merchants/${MERCHANT_ID}`)
  await expect(page.getByRole('heading', { name: 'Sunrise Cafe' })).toBeVisible()
  await expect(page.getByText('Staff', { exact: true })).toBeVisible()
  await expect(page.getByText('Ana Reyes')).toBeVisible()
})
