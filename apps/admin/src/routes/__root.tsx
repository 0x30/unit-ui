import { Link, Outlet } from '@tanstack/react-router'
import { createAppRoot, useAccess, useI18n, useMenu } from '@unit/core'
import type { MenuItem } from '@unit/core'
import { LocaleSelect } from '@/locale-select.tsx'
import { signOut } from '@/session.ts'

export const Route = createAppRoot(Layout)

function Layout() {
  const { session, refresh } = useAccess()
  const { t } = useI18n()
  const menu = useMenu()
  if (!session) {
    return (
      <>
        <LocaleSelect />
        <Outlet />
      </>
    )
  }
  return (
    <>
      <nav aria-label={t({ zh: '主菜单', en: 'Main menu' })}>
        <MenuList items={menu} />
      </nav>
      <header>
        {session.name} <LocaleSelect />
        <button onClick={() => signOut().then(refresh)}>
          {t({ zh: '退出登录', en: 'Sign out' })}
        </button>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}

function MenuList({ items }: { items: MenuItem[] }) {
  const { t } = useI18n()
  return (
    <ul>
      {items.map(({ id, to, title, children }) => (
        <li key={id}>
          {children.length > 0 ? t(title) : <Link to={to}>{t(title)}</Link>}
          {children.length > 0 && <MenuList items={children} />}
        </li>
      ))}
    </ul>
  )
}
