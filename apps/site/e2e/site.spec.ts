import { expect, test } from '@playwright/test'

test('从首页能点到的每个页面都能直接打开，没有报错', async ({ page }) => {
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) problems.push(message.text())
  })

  // 边打开边把页面里的链接加进来，直到没有新的
  const paths = new Set(['/unit-ui/'])
  for (const path of paths) {
    const response = await page.goto(path)
    expect(response?.status(), path).toBe(200)
    await expect(page.getByRole('heading', { level: 1 }), path).toBeVisible()
    const links = page.locator('a[href^="/"]')
    for (const link of await links.all()) paths.add((await link.getAttribute('href'))!)
  }
  expect([...paths]).toContain('/unit-ui/components/button')
  expect(problems).toEqual([])
})

test('文档里的示例跟随顶部的账号', async ({ page }) => {
  await page.goto('components/button')
  const refund = page.getByRole('button', { name: '退款' })
  await expect(refund).toBeVisible()
  await page.getByLabel('账号').selectOption('客服')
  await expect(refund).toHaveCount(0)
})

test('示例后台沿用官网选的主题色，刷新后停在原来的页面', async ({ page }) => {
  await page.goto('')
  await page.getByLabel('铁锈红').check()
  await page.goto('demo/')
  await page.getByRole('button', { name: '以管理员登录' }).click()
  await page.getByRole('link', { name: '订单' }).click()
  await expect(page).toHaveURL('demo/orders')
  await page.reload()
  await expect(page.getByRole('row')).toHaveCount(4)
  await expect(page.getByLabel('铁锈红')).toBeChecked()
})

test('地址不存在时提示找不到页面', async ({ page }) => {
  // GitHub Pages 找不到文件时返回 404.html
  await page.goto('404.html')
  await expect(page.getByRole('heading')).toHaveText('没有找到这个页面')
})
