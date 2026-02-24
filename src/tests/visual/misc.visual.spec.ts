import {expect, test} from '@playwright/test'

test.describe('Miscellaneous Components Visual Tests', () => {
  test.describe('Badge', () => {
    test('all badge variants', async ({page}) => {
      await page.goto('/test-components/badge/all')

      const container = page.locator('[data-testid="visual-test-container"]')
      await expect(container).toBeVisible()

      await expect(container).toHaveScreenshot('badge-all-variants.png')
    })
  })
})
