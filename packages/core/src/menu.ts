import type { AnyRoute, RegisteredRouter, RouteById, RouteIds } from '@tanstack/react-router'
import type { ComponentType } from 'react'
import { can } from './access.ts'
import type { Requirement } from './access.ts'
import type { Session, Text } from './register.ts'

export interface MenuOptions {
  /** 同级菜单从小到大排列。 */
  order: number
  icon?: ComponentType<{ className?: string }>
}

declare module '@tanstack/react-router' {
  interface StaticDataRouteOption {
    /** 进入条件，每个路由都要写。父级的条件对子级同样生效。 */
    access: Requirement
    /** 用于菜单、面包屑和浏览器标题。 */
    title?: Text
    /** 写了才进菜单，子路由的菜单项自动收在下面。 */
    menu?: MenuOptions
  }
}

/** 带参数的页面没有固定地址，不能进菜单。 */
type MenuPath = Exclude<
  RouteById<RegisteredRouter['routeTree'], RouteIds<RegisteredRouter['routeTree']>>['fullPath'],
  `${string}$${string}`
>

export interface MenuItem {
  id: string
  to: MenuPath
  title: Text
  order: number
  icon: MenuOptions['icon']
  children: MenuItem[]
}

const childrenOf = (route: AnyRoute): AnyRoute[] => route.children ?? []

const hasMenu = (route: AnyRoute): boolean =>
  Boolean(route.options.staticData.menu) || childrenOf(route).some(hasMenu)

/** 菜单就是路由树里写了 menu、且当前用户能进的部分。 */
export function buildMenu(route: AnyRoute, session: Session | null): MenuItem[] {
  const { access, title, menu } = route.options.staticData
  if (!can(session, access)) return []
  const children = childrenOf(route)
    .flatMap((child) => buildMenu(child, session))
    .sort((a, b) => a.order - b.order)
  if (!menu) return children
  if (!title) throw new Error(`路由 ${route.id} 写了 menu，还需要写 title`)
  // 分组下的页面都进不去时，分组本身也不显示
  if (children.length === 0 && childrenOf(route).some(hasMenu)) return []
  return [{ id: route.id, to: route.to, title, order: menu.order, icon: menu.icon, children }]
}
