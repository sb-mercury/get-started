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

  test.describe('StatusFilterDropdown', () => {
    test('default open state with unchecked options', async ({page}) => {
      await page.goto('/test-components/status-filter-dropdown/default')

      const container = page.locator('[data-testid="visual-test-container"]')
      await expect(container).toBeVisible()

      await expect(container).toHaveScreenshot('status-filter-dropdown-default.png')
    })

    test('open state with selection', async ({page}) => {
      await page.goto('/test-components/status-filter-dropdown/withSelection')

      const container = page.locator('[data-testid="visual-test-container"]')
      await expect(container).toBeVisible()

      await expect(container).toHaveScreenshot(
        'status-filter-dropdown-with-selection.png',
      )
    })
  })
})
