// @vitest-environment happy-dom
import { Outlet, RouterProvider, createMemoryHistory, createRoute } from '@tanstack/react-router'
import { createRoot } from 'react-dom/client'
import { beforeEach, expect, test, vi } from 'vitest'
import { createApp, createAppRoot, useMenu } from '../src/app.tsx'
import { useI18n } from '../src/i18n.tsx'

beforeEach(() => localStorage.clear())

function Layout() {
  const { locales, setLocale, t } = useI18n()
  const menu = useMenu()
  return (
    <>
      {Object.entries(locales).map(([code, name]) => (
        <button key={code} onClick={() => setLocale(code)}>
          {name}
        </button>
      ))}
      [{menu.map(({ title }) => t(title)).join(' ')}]<Outlet />
    </>
  )
}

function Home() {
  const count = 3
  return useI18n().t({ zh: `共 ${count} 单`, en: `${count} orders` })
}

const Missing = () => useI18n().t({ zh: '没有这个页面', en: 'Page not found' })

function open(languages: string[], url = '/') {
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue(languages)
  const root = createAppRoot(Layout)
  const home = createRoute({
    getParentRoute: () => root,
    path: '/',
    component: Home,
    staticData: { access: 'public', title: { zh: '首页', en: 'Home' }, menu: { order: 1 } },
  })
  const { router } = createApp({
    name: { zh: '后台', en: 'Admin' },
    routeTree: root.addChildren([home]),
    init: async () => null,
    signIn: '/',
    locales: { zh: '中文', en: 'English' },
    accents: { gray: { label: { zh: '灰', en: 'Gray' }, color: 'gray' } },
    views: { pending: () => null, error: () => null, notFound: Missing, forbidden: () => null },
    history: createMemoryHistory({ initialEntries: [url] }),
  })
  const container = document.createElement('div')
  createRoot(container).render(<RouterProvider router={router} />)
  const shows = (text: string) => vi.waitFor(() => expect(container.textContent).toContain(text))
  const choose = (name: string) =>
    [...container.querySelectorAll('button')].find((item) => item.textContent === name)?.click()
  return { choose, shows }
}

test.each([
  [['en-GB', 'zh-CN'], '[Home]3 orders'],
  [['fr-FR', 'en'], '[Home]3 orders'],
  [['fr-FR'], '[首页]共 3 单'],
])('浏览器语言是 %j 时显示 %s', async (languages, expected) => {
  await open(languages).shows(expected)
})

test('切换后菜单和页面一起更新，下次打开仍然有效', async () => {
  const { choose, shows } = open(['zh-CN'])
  await shows('[首页]共 3 单')
  expect(document.documentElement.lang).toBe('zh')
  choose('English')
  await shows('[Home]3 orders')
  expect(document.documentElement.lang).toBe('en')
  await vi.waitFor(() => expect(document.title).toBe('Home · Admin'))
  await open(['zh-CN']).shows('[Home]3 orders')
})

test('记录的语言已经不支持时，重新按浏览器语言选', async () => {
  localStorage.setItem('unit.locale', 'pt')
  await open(['en-US']).shows('[Home]3 orders')
})

test('找不到页面的提示也会翻译', async () => {
  await open(['en-US'], '/nowhere').shows('[Home]Page not found')
})
