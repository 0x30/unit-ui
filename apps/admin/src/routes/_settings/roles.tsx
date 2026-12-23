import { createFileRoute } from '@tanstack/react-router'
import { access } from '@/access.ts'

export const Route = createFileRoute('/_settings/roles')({
  component: Roles,
  staticData: {
    access: 'roles.read',
    title: { zh: '角色权限', en: 'Roles' },
    menu: { order: 10 },
  },
})

function Roles() {
  return (
    <>
      <h1>角色权限</h1>
      {access.groups.map(({ module, label, permissions }) => (
        <section key={module}>
          <h2>{label.zh}</h2>
          <ul>
            {permissions.map((permission) => (
              <li key={permission.code}>
                {permission.label.zh} <code>{permission.code}</code>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
