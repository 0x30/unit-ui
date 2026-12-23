import { createFileRoute } from '@tanstack/react-router'
import { useAccess, useI18n } from '@unit/core'
import { Button } from '@unit/ui'
import { signIn } from '@/session.ts'

export const Route = createFileRoute('/login')({
  component: Login,
  staticData: { access: 'public', title: { zh: '登录', en: 'Sign in' } },
})

function Login() {
  const { refresh } = useAccess()
  const { t } = useI18n()
  const enter = (account: string) => signIn(account).then(refresh)
  return (
    <main>
      <h1>{t({ zh: '登录', en: 'Sign in' })}</h1>
      <Button variant="primary" onClick={() => enter('admin')}>
        {t({ zh: '以管理员登录', en: 'Sign in as admin' })}
      </Button>
      <Button onClick={() => enter('support')}>
        {t({ zh: '以客服登录', en: 'Sign in as support' })}
      </Button>
    </main>
  )
}
