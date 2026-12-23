import { createFileRoute } from '@tanstack/react-router'
import { useAccess } from '@unit/core'
import { signIn } from '@/session.ts'

export const Route = createFileRoute('/login')({
  component: Login,
  staticData: { access: 'public', title: { zh: '登录', en: 'Sign in' } },
})

function Login() {
  const { refresh } = useAccess()
  const enter = (account: string) => signIn(account).then(refresh)
  return (
    <main>
      <h1>登录</h1>
      <button onClick={() => enter('admin')}>以管理员登录</button>
      <button onClick={() => enter('support')}>以客服登录</button>
    </main>
  )
}
