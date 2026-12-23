import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const menu = (page: Page, name: string) =>
  page.getByRole('navigation', { name: '主菜单' }).getByRole('link', { name, exact: true })
const refund = (page: Page) => page.getByRole('button', { name: '退款' })

test('登录后回到原来的页面，管理员可以退款', async ({ page }) => {
  await page.goto('/orders')
  await expect(page).toHaveURL('/login?redirect=%2Forders')
  await page.getByRole('button', { name: '以管理员登录' }).click()
  await expect(page).toHaveURL('/orders')
  await expect(menu(page, '订单')).toBeVisible()
  await expect(menu(page, '角色权限')).toBeVisible()
  await expect(refund(page)).toHaveCount(2)
  await refund(page).first().click()
  await expect(refund(page)).toHaveCount(1)
})

test('换成客服登录，菜单和按钮随之减少', async ({ page }) => {
  await page.goto('/orders')
  await page.getByRole('button', { name: '以管理员登录' }).click()
  await page.getByRole('button', { name: '退出登录' }).click()
  await page.getByRole('button', { name: '以客服登录' }).click()
  await expect(page).toHaveURL('/orders')
  await expect(menu(page, '订单')).toBeVisible()
  await expect(menu(page, '角色权限')).toHaveCount(0)
  await expect(page.getByRole('row')).toHaveCount(4)
  await expect(refund(page)).toHaveCount(0)
})

test('没有权限的页面，直接输入地址也打不开', async ({ page }) => {
  await page.goto('/roles')
  await page.getByRole('button', { name: '以客服登录' }).click()
  await expect(page).toHaveURL('/roles')
  await expect(page.getByRole('heading')).toHaveText('你没有权限打开这个页面')
  await expect(menu(page, '订单')).toBeVisible()
  await expect(menu(page, '角色权限')).toHaveCount(0)
})
