import {
  createRootRouteWithContext,
  createRouter,
  notFound,
  redirect,
  rootRouteId,
  useMatches,
  useRouteContext,
  useRouter,
} from '@tanstack/react-router'
import type {
  AnyContext,
  AnyRoute,
  Register,
  RootRoute,
  RouteById,
  RouteComponent,
  RouteIds,
  RouterHistory,
} from '@tanstack/react-router'
import { useEffect } from 'react'
import type { ComponentType, ReactNode } from 'react'
import { can } from './access.ts'
import type { Requirement } from './access.ts'
import { I18nProvider, useI18n } from './i18n.tsx'
import type { Locales } from './i18n.tsx'
import { buildMenu } from './menu.ts'
import type { MenuItem } from './menu.ts'
import type { Session, Text } from './register.ts'
import { ThemeProvider } from './theme.tsx'
import type { Accents } from './theme.tsx'

interface AppContext {
  /** undefined 表示还没执行 init，null 表示未登录。 */
  session: Session | null | undefined
  signIn: string | undefined
  refresh: () => Promise<void>
}

interface GuardOptions {
  context: AppContext
  location: { href: string; search: { redirect?: unknown } }
  matches: readonly { fullPath: string; staticData: { access: Requirement } }[]
}

const FORBIDDEN = 'forbidden'

/** 只认站内地址，避免有人用登录链接把用户带到外部网站。 */
const isInternal = (href: unknown): href is string =>
  typeof href === 'string' && /^\/(?![\s/\\])/.test(href)

/** 每次跳转先检查整条路由，通过后才执行页面的 loader。 */
async function guard({ context, location, matches }: GuardOptions): Promise<void> {
  const { session, signIn, refresh } = context
  // refresh 会带着登录信息重新加载，这一次加载随之作废
  if (session === undefined) return refresh()
  // 已登录的人不停在登录页
  if (session && matches.at(-1)?.fullPath === signIn) {
    const { redirect: target } = location.search
    throw redirect({ href: isInternal(target) ? target : '/' })
  }
  if (matches.every(({ staticData }) => can(session, staticData.access))) return
  if (session || !signIn) throw notFound({ data: FORBIDDEN })
  throw redirect({ to: signIn, search: { redirect: location.href } })
}

/** 根路由必须用它创建，权限检查就挂在这里。 */
export const createAppRoot = (
  component: RouteComponent,
): RootRoute<Register, undefined, AppContext, AnyContext, typeof guard> =>
  createRootRouteWithContext<AppContext>()<Register, AnyContext, typeof guard>({
    component,
    beforeLoad: guard,
    staticData: { access: 'public' },
  })

export interface AppOptions<TRouteTree extends AnyRoute> {
  /** 应用名，显示在浏览器标题里。 */
  name: Text
  routeTree: TRouteTree
  /** 取当前登录信息，未登录返回 null。 */
  init: () => Promise<Session | null>
  /**
   * 登录页。未登录的访问会转到这里，登录后调用 refresh 就会回到原地址。
   * 没有登录页的应用不用写。
   */
  signIn?: RouteById<TRouteTree, RouteIds<TRouteTree>>['fullPath']
  locales: Locales
  accents: Accents
  views: {
    pending: ComponentType
    error: ComponentType<{ error: Error; retry: () => void }>
    notFound: ComponentType
    forbidden: ComponentType
  }
  basepath?: string
  history?: RouterHistory
}

/** 浏览器标题由当前页面的 title 和应用名组成。 */
function DocumentTitle({ name }: { name: Text }) {
  const { t } = useI18n()
  const page = useMatches({
    select: (matches) => matches.findLast(({ staticData }) => staticData.title)?.staticData.title,
  })
  const title = page ? `${t(page)} · ${t(name)}` : t(name)
  useEffect(() => {
    document.title = title
  }, [title])
  return null
}

export function createApp<TRouteTree extends AnyRoute>(options: AppOptions<TRouteTree>) {
  const { name, routeTree, init, signIn, locales, accents, views, ...routerOptions } = options
  if (routeTree.options.beforeLoad !== guard) {
    throw new Error('根路由要用 createAppRoot 创建，否则权限检查不会生效')
  }
  const { pending, error: Failed, notFound: NotFound, forbidden: Forbidden } = views

  /** 重新执行 init，再按新的登录信息检查当前页面。登录后、权限变化后调用。 */
  async function refresh(): Promise<void> {
    const session = await init()
    router.update({
      ...router.options,
      context: { session, signIn, refresh },
    } as Parameters<typeof router.update>[0])
    await router.invalidate()
  }

  const router = createRouter({
    ...routerOptions,
    routeTree,
    context: { session: undefined, signIn, refresh },
    // 更新数据、返回上一页时，停在原来的位置
    scrollRestoration: true,
    InnerWrap: ({ children }: { children: ReactNode }) => (
      <I18nProvider locales={locales}>
        <ThemeProvider accents={accents}>
          <DocumentTitle name={name} />
          {children}
        </ThemeProvider>
      </I18nProvider>
    ),
    defaultPendingComponent: pending,
    defaultErrorComponent: function AppError({ error }: { error: Error }) {
      const { invalidate } = useRouter()
      return <Failed error={error} retry={() => invalidate()} />
    },
    defaultNotFoundComponent: ({ data }: { data?: unknown }) =>
      data === FORBIDDEN ? <Forbidden /> : <NotFound />,
  } as Parameters<typeof createRouter<TRouteTree>>[0])

  return { router, refresh }
}

/** 登录信息和权限判断，页面和组件都从这里取。 */
export function useAccess() {
  const { session = null, refresh }: AppContext = useRouteContext({ from: rootRouteId })
  return { session, refresh, can: (requirement: Requirement) => can(session, requirement) }
}

/** 当前用户的菜单。 */
export function useMenu(): MenuItem[] {
  const { routeTree } = useRouter()
  return buildMenu(routeTree, useAccess().session)
}
