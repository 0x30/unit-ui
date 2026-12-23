import { Link, Outlet } from '@tanstack/react-router'
import { createAppRoot, useAccess, useI18n, useMenu } from '@unit/core'
import type { MenuItem } from '@unit/core'
import { Button } from '@unit/ui'
import { LocaleSelect } from '@/locale-select.tsx'
import { signOut } from '@/session.ts'
import { ThemeSelect } from '@/theme-select.tsx'

export const Route = createAppRoot(Layout)

function Layout() {
  const { session, refresh } = useAccess()
  const { t } = useI18n()
  const menu = useMenu()
  if (!session) {
    return (
      <div className="entry">
        <header>
          <LocaleSelect />
          <ThemeSelect />
        </header>
        <Outlet />
      </div>
    )
  }
  return (
    <div className="shell">
      <nav aria-label={t({ zh: '主菜单', en: 'Main menu' })}>
        <MenuList items={menu} />
      </nav>
      <header>
        <LocaleSelect />
        <ThemeSelect />
        <span>{session.name}</span>
        <Button onClick={() => signOut().then(refresh)}>
          {t({ zh: '退出登录', en: 'Sign out' })}
        </Button>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

function MenuList({ items }: { items: MenuItem[] }) {
  const { t } = useI18n()
  return (
    <ul>
      {items.map(({ id, to, title, icon: Icon, children }) => {
        const label = (
          <>
            {Icon && <Icon />}
            {t(title)}
          </>
        )
        return (
          <li key={id}>
            {children.length > 0 ? <span>{label}</span> : <Link to={to}>{label}</Link>}
            {children.length > 0 && <MenuList items={children} />}
          </li>
        )
      })}
    </ul>
  )
}
