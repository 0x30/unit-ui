import { createFileRoute } from '@tanstack/react-router'
import { useI18n } from '@unit/core'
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
  const { t } = useI18n()
  return (
    <>
      <h1>{t({ zh: '角色权限', en: 'Roles' })}</h1>
      {access.groups.map(({ module, label, permissions }) => (
        <section key={module}>
          <h2>{t(label)}</h2>
          <ul>
            {permissions.map((permission) => (
              <li key={permission.code}>
                {t(permission.label)} <code>{permission.code}</code>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
