import { Link, Outlet } from '@tanstack/react-router'
import { createAppRoot, useI18n, useMenu } from '@unit/core'
import type { MenuItem } from '@unit/core'
import { Button, LocaleSelect, ThemeSelect } from '@unit/ui'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { AccountSelect } from '@/account-select.tsx'

export const Route = createAppRoot(Layout)

function Layout() {
  const { t } = useI18n()
  const menu = useMenu()
  const [open, setOpen] = useState(false)
  return (
    <div className="site">
      <header className="contexts">
        <Link to="/">{'unit-ui'}</Link>
        <Button aria-expanded={open} onClick={() => setOpen(!open)}>
          {t({ zh: '目录', en: 'Contents' })}
        </Button>
        <Context label={t({ zh: '账号', en: 'Account' })}>
          <AccountSelect />
        </Context>
        <Context label={t({ zh: '语言', en: 'Language' })}>
          <LocaleSelect />
        </Context>
        <Context label={t({ zh: '主题', en: 'Theme' })}>
          <ThemeSelect />
        </Context>
      </header>
      <nav
        aria-label={t({ zh: '目录', en: 'Contents' })}
        data-open={open}
        onClick={() => setOpen(false)}
      >
        <MenuList items={menu} />
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

function Context({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <span aria-hidden>{label}</span>
      <div>{children}</div>
    </div>
  )
}

function MenuList({ items }: { items: MenuItem[] }) {
  const { t } = useI18n()
  return (
    <ul>
      {items.map(({ id, to, title, children }) => (
        <li key={id}>
          {children.length > 0 ? <span>{t(title)}</span> : <Link to={to}>{t(title)}</Link>}
          {children.length > 0 && <MenuList items={children} />}
        </li>
      ))}
    </ul>
  )
}
