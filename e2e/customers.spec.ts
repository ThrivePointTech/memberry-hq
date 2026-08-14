import { test, expect } from './fixtures/auth'
import { CUSTOMER_ID } from './mock-data/fixtures.mts'

test('customers list renders and links to customer detail with a Redemptions section', async ({ page }) => {
  await page.goto('/customers')

  await expect(page.getByRole('heading', { name: 'Customers' })).toBeVisible()
  const row = page.getByRole('link', { name: 'Juan Dela Cruz' })
  await expect(row).toBeVisible()

  await row.click()

  await expect(page).toHaveURL(`/customers/${CUSTOMER_ID}`)
  await expect(page.getByRole('heading', { name: 'Juan Dela Cruz' })).toBeVisible()
  await expect(page.getByText('Redemptions', { exact: true })).toBeVisible()
  await expect(page.getByText('Coffee Redemption')).toBeVisible()
})
