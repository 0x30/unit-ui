import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

// 窗口矮一些，订单页才需要滚动
test.use({ viewport: { width: 1100, height: 260 } })

const refund = (page: Page) => page.getByRole('button', { name: '退款' })

/** 等页面稳定后再取滚动位置，取早了会拿到跳动之前的值。 */
async function scrolled(page: Page) {
  await page.waitForTimeout(200)
  return page.evaluate(() => window.scrollY)
}

async function openOrdersAtBottom(page: Page) {
  await page.goto('/orders')
  await page.getByRole('button', { name: '以管理员登录' }).click()
  await expect(page).toHaveURL('/orders')
  await page.goto('/orders', { waitUntil: 'networkidle' })
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  const position = await scrolled(page)
  expect(position).toBeGreaterThan(0)
  return position
}

test('退款后停在原来的位置', async ({ page }) => {
  const position = await openOrdersAtBottom(page)
  await refund(page).first().click()
  await expect(refund(page)).toHaveCount(1)
  expect(await scrolled(page)).toBe(position)
})

test('打开别的页面从顶部开始，返回时回到原来的位置', async ({ page }) => {
  const position = await openOrdersAtBottom(page)
  await page.getByRole('link', { name: '角色权限' }).click()
  await expect(page).toHaveURL('/roles')
  expect(await scrolled(page)).toBe(0)
  await page.goBack()
  await expect(refund(page)).toHaveCount(2)
  expect(await scrolled(page)).toBe(position)
})
