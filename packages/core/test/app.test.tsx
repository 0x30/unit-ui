// @vitest-environment happy-dom
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
} from '@tanstack/react-router'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { createApp, createAppRoot, useAccess, useMenu } from '../src/app.tsx'

const name = { zh: '后台' }
const locales = { zh: '中文' }
const accents = { gray: { label: { zh: '灰' }, color: 'gray' } }
const views = {
  pending: () => '加载中',
  error: function Failed({ error, retry }: { error: Error; retry: () => void }) {
    const { can } = useAccess()
    return can('public') && <button onClick={retry}>{error.message}</button>
  },
  notFound: () => '没有这个页面',
  forbidden: () => '没有权限',
}

function Layout() {
  const menu = useMenu()
  return (
    <>
      [{menu.map(({ title }) => title.zh).join(' ')}]<Outlet />
    </>
  )
}

function Orders() {
  return useAccess().can('orders.refund') ? '订单列表，可退款' : '订单列表'
}

function open(
  url: string,
  init: () => Promise<{ permissions: string[] } | null>,
  options: { basepath?: string; signIn?: '/login' } = {},
) {
  const loadOrders = vi.fn()
  const root = createAppRoot(Layout)
  const login = createRoute({
    getParentRoute: () => root,
    path: 'login',
    component: () => '登录页',
    staticData: { access: 'public' },
  })
  const home = createRoute({
    getParentRoute: () => root,
    path: '/',
    component: () => '欢迎',
    staticData: { access: 'signedIn', title: { zh: '首页' }, menu: { order: 1 } },
  })
  const orders = createRoute({
    getParentRoute: () => root,
    path: 'orders',
    loader: () => loadOrders(),
    component: Orders,
    staticData: { access: 'orders.read', title: { zh: '订单' }, menu: { order: 2 } },
  })
  const app = createApp({
    name,
    routeTree: root.addChildren([login, home, orders]),
    init,
    signIn: '/login',
    locales,
    accents,
    views,
    history: createMemoryHistory({ initialEntries: [url] }),
    ...options,
  })
  const container = document.createElement('div')
  createRoot(container).render(<RouterProvider router={app.router} />)
  const shows = (text: string) => vi.waitFor(() => expect(container.textContent).toBe(text))
  return { app, container, loadOrders, shows }
}

test('未登录时转到登录页并带上原地址，不加载数据', async () => {
  const { app, loadOrders, shows } = open('/orders?page=2', async () => null)
  await shows('[]登录页')
  expect(app.router.state.location).toMatchObject({
    pathname: '/login',
    search: { redirect: '/orders?page=2' },
  })
  expect(loadOrders).not.toHaveBeenCalled()
})

test('登录后回到原来的页面，退出后转到登录页', async () => {
  let session: { permissions: string[] } | null = null
  const { app, shows } = open('/unit-ui/orders?page=2', async () => session, {
    basepath: '/unit-ui',
  })
  await shows('[]登录页')
  session = { permissions: ['orders.read'] }
  await app.refresh()
  await shows('[首页 订单]订单列表')
  expect(app.router.history.location.href).toBe('/unit-ui/orders?page=2')
  session = null
  await app.refresh()
  await shows('[]登录页')
})

test.each(['https://evil.com', '//evil.com', '/\\evil.com', '/\t/evil.com', 'javascript:alert(1)'])(
  '登录后不会跳到站外：%j',
  async (target) => {
    const url = '/login?redirect=' + encodeURIComponent(target)
    const { app, shows } = open(url, async () => ({ permissions: [] }))
    await shows('[首页]欢迎')
    expect(app.router.history.location.href).toBe('/')
  },
)

test('没有权限时保留布局和地址，不加载数据', async () => {
  const { app, loadOrders, shows } = open('/orders', async () => ({ permissions: [] }))
  await shows('[首页]没有权限')
  expect(app.router.state.location.pathname).toBe('/orders')
  expect(loadOrders).not.toHaveBeenCalled()
})

test('没有登录页的应用，未登录时直接提示没有权限', async () => {
  const { app, loadOrders, shows } = open('/orders', async () => null, { signIn: undefined })
  await shows('[]没有权限')
  expect(app.router.state.location.pathname).toBe('/orders')
  expect(loadOrders).not.toHaveBeenCalled()
})

test('有权限时正常打开', async () => {
  const { loadOrders, shows } = open('/orders', async () => ({ permissions: ['orders.read'] }))
  await shows('[首页 订单]订单列表')
  expect(loadOrders).toHaveBeenCalledOnce()
})

test('浏览器标题跟随当前页面', async () => {
  const { app, shows } = open('/', async () => ({ permissions: ['orders.read'] }))
  const titled = (title: string) => vi.waitFor(() => expect(document.title).toBe(title))
  await shows('[首页 订单]欢迎')
  await titled('首页 · 后台')
  await app.router.navigate({ to: '/orders' })
  await titled('订单 · 后台')
})

test('地址不存在时保留布局', async () => {
  const { shows } = open('/nowhere', async () => ({ permissions: [] }))
  await shows('[首页]没有这个页面')
})

test('权限变化后 refresh，当前页面随之更新', async () => {
  const permissions: string[] = []
  const { app, shows } = open('/orders', async () => ({ permissions: [...permissions] }))
  await shows('[首页]没有权限')
  permissions.push('orders.read', 'orders.refund')
  await app.refresh()
  await shows('[首页 订单]订单列表，可退款')
})

test('init 失败时显示错误，重试后恢复', async () => {
  const init = vi
    .fn(async () => ({ permissions: [] as string[] }))
    .mockRejectedValueOnce(new Error('连不上服务器'))
  const { container, shows } = open('/', init)
  await shows('连不上服务器')
  container.querySelector('button')?.click()
  await shows('[首页]欢迎')
})

test('根路由没用 createAppRoot 时直接报错', () => {
  const routeTree = createRootRoute({ staticData: { access: 'public' } })
  expect(() =>
    createApp({ name, routeTree, init: async () => null, signIn: '/', locales, accents, views }),
  ).toThrow('createAppRoot')
})

test('登录页地址写错通不过类型检查', () => {
  const routeTree = createAppRoot(Layout)
  // @ts-expect-error 没有 /signin 这个页面
  createApp({ name, routeTree, init: async () => null, signIn: '/signin', locales, accents, views })
})
