import { expect, test } from '@playwright/test'

const pairs: [text: string, background: string][] = [
  ['text', 'canvas'],
  ['text', 'surface'],
  ['muted', 'canvas'],
  ['muted', 'surface'],
  ['accent-text', 'canvas'],
  ['accent-text', 'surface'],
  ['accent-text', 'accent-soft'],
  ['on-accent', 'accent'],
]

test('换成什么主题色，明暗两种模式下文字都看得清', async ({ page }) => {
  await page.goto('/login')
  const unreadable = await page.evaluate((pairs) => {
    const { dataset, style } = document.documentElement
    const probe = document.body.appendChild(document.createElement('i'))
    const context = document.createElement('canvas').getContext('2d')!

    const luminance = (token: string) => {
      probe.style.color = `var(--color-${token})`
      context.fillStyle = getComputedStyle(probe).color
      context.fillRect(0, 0, 1, 1)
      const [r = 0, g = 0, b = 0] = Array.from(context.getImageData(0, 0, 1, 1).data, (value) => {
        const channel = value / 255
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
      })
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const contrast = (a: string, b: string) => {
      const [dark = 0, light = 0] = [luminance(a), luminance(b)].sort((x, y) => x - y)
      return (light + 0.05) / (dark + 0.05)
    }

    const vivid = Array.from({ length: 36 }, (_, index) => `oklch(0.6 0.3 ${index * 10})`)
    return ['light', 'dark'].flatMap((mode) =>
      ['black', 'white', ...vivid].flatMap((brand) => {
        dataset.mode = mode
        style.setProperty('--brand', brand)
        return pairs
          .map(([text, background]) => ({
            mode,
            brand,
            text,
            background,
            ratio: contrast(text, background),
          }))
          .filter(({ ratio }) => ratio < 4.5)
      }),
    )
  }, pairs)
  expect(unreadable).toEqual([])
})

test('切换明暗和主题色后立即生效，刷新后仍然有效', async ({ page }) => {
  const applied = () =>
    page.evaluate(() => {
      const { dataset, style } = document.documentElement
      return [dataset.mode, style.getPropertyValue('--brand')]
    })
  await page.goto('/login')
  await page.getByLabel('明暗').selectOption('深色')
  await page.getByLabel('铁锈红').check()
  await expect.poll(applied).toEqual(['dark', '#b4532a'])
  await page.reload()
  await expect(page.getByLabel('明暗')).toHaveValue('dark')
  await expect(page.getByLabel('铁锈红')).toBeChecked()
  await expect.poll(applied).toEqual(['dark', '#b4532a'])
})

test('选了深色的人，刷新时不会先闪一下浅色', async ({ page }) => {
  await page.goto('/login')
  await page.getByLabel('明暗').selectOption('深色')
  // 拦下脚本，停在应用启动之前
  await page.route('**/*.js', (route) => route.abort())
  await page.reload()
  await expect(page.locator('#root')).toBeEmpty()
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark')
})
