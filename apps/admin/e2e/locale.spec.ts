import { expect, test } from '@playwright/test'

test('切换语言后，菜单、页面和浏览器标题一起更新，刷新后仍然有效', async ({ page }) => {
  const isEnglish = async () => {
    await expect(page).toHaveTitle('Orders · Demo admin')
    await expect(page.getByRole('link')).toContainText(['Home', 'Orders', 'Roles'])
    await expect(page.getByRole('button', { name: 'Refund' })).toHaveCount(2)
  }
  await page.goto('/orders')
  await page.getByRole('button', { name: '以管理员登录' }).click()
  await expect(page).toHaveTitle('订单 · 示例后台')
  await page.getByLabel('语言').selectOption('English')
  await isEnglish()
  await page.reload()
  await isEnglish()
})

test.describe('浏览器语言是英文', () => {
  test.use({ locale: 'en-GB' })

  test('第一次打开就是英文', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading')).toHaveText('Sign in')
  })
})
