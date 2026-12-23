import { createMemoryHistory, createRootRoute, createRoute, createRouter } from '@tanstack/react-router'
import { expect, test } from 'vitest'
import { buildMenu } from '../src/menu.ts'
import type { MenuItem } from '../src/menu.ts'

const t = (zh: string) => ({ zh })

const root = createRootRoute({ staticData: { access: 'public' } })
const login = createRoute({
  getParentRoute: () => root,
  path: 'login',
  staticData: { access: 'public', title: t('登录') },
})
const home = createRoute({
  getParentRoute: () => root,
  path: '/',
  staticData: { access: 'signedIn', title: t('首页'), menu: { order: 1 } },
})
const trade = createRoute({
  getParentRoute: () => root,
  path: 'trade',
  staticData: { access: 'signedIn', title: t('交易'), menu: { order: 2 } },
})
const orders = createRoute({
  getParentRoute: () => trade,
  path: 'orders',
  staticData: { access: 'orders.read', title: t('订单'), menu: { order: 1 } },
})
const detail = createRoute({
  getParentRoute: () => trade,
  path: 'orders/$id',
  staticData: { access: 'orders.read', title: t('订单详情') },
})
const routeTree = root.addChildren([login, trade.addChildren([detail, orders]), home])
createRouter({ routeTree, history: createMemoryHistory() })

type Shape = [title: string | undefined, to: string, children: Shape[]]
const shape = (items: MenuItem[]): Shape[] =>
  items.map(({ title, to, children }) => [title.zh, to, shape(children)])

test('按层级和顺序生成菜单，登录页和详情页不进菜单', () => {
  expect(shape(buildMenu(routeTree, { permissions: ['orders.read'] }))).toEqual([
    ['首页', '/', []],
    ['交易', '/trade', [['订单', '/trade/orders', []]]],
  ])
})

test('分组下没有能进的页面时，分组也不显示', () => {
  expect(shape(buildMenu(routeTree, { permissions: [] }))).toEqual([['首页', '/', []]])
})

test('未登录时没有菜单', () => {
  expect(buildMenu(routeTree, null)).toEqual([])
})

test('漏写 access 通不过类型检查', () => {
  // @ts-expect-error 没写 staticData
  createRoute({ getParentRoute: () => root, path: 'a' })
  // @ts-expect-error 没写 access
  createRoute({ getParentRoute: () => root, path: 'b', staticData: { title: t('无') } })
})
