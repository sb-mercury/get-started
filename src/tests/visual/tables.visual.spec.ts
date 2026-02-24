import {expect, test} from '@playwright/test'

test.describe('Table Components Visual Tests', () => {
  test.describe('DSTable', () => {
    test('default table variant', async ({page}) => {
      await page.goto('/test-components/ds-table/default')

      const container = page.locator('[data-testid="visual-test-container"]')
      await expect(container).toBeVisible()

      await expect(container).toHaveScreenshot('ds-table-default.png')
    })

    test('interactive table variant', async ({page}) => {
      await page.goto('/test-components/ds-table/interactive')

      const container = page.locator('[data-testid="visual-test-container"]')
      await expect(container).toBeVisible()

      await expect(container).toHaveScreenshot('ds-table-interactive.png')
    })

    test('all table variants', async ({page}) => {
      await page.goto('/test-components/ds-table/all')

      const container = page.locator('[data-testid="visual-test-container"]')
      await expect(container).toBeVisible()

      await expect(container).toHaveScreenshot('ds-table-all-variants.png')
    })
  })
})
