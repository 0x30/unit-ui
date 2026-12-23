import { Link, Outlet } from '@tanstack/react-router'
import { createAppRoot, useAccess, useMenu } from '@unit/core'
import type { MenuItem } from '@unit/core'
import { signOut } from '@/session.ts'

export const Route = createAppRoot(Layout)

function Layout() {
  const { session, refresh } = useAccess()
  const menu = useMenu()
  if (!session) return <Outlet />
  return (
    <>
      <nav aria-label="主菜单">
        <MenuList items={menu} />
      </nav>
      <header>
        {session.name} <button onClick={() => signOut().then(refresh)}>退出登录</button>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}

function MenuList({ items }: { items: MenuItem[] }) {
  return (
    <ul>
      {items.map(({ id, to, title, children }) => (
        <li key={id}>
          {children.length > 0 ? title.zh : <Link to={to}>{title.zh}</Link>}
          {children.length > 0 && <MenuList items={children} />}
        </li>
      ))}
    </ul>
  )
}
