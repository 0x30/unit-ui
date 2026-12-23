import { Link, createFileRoute } from '@tanstack/react-router'
import { useAccess, useI18n } from '@unit/core'
import { Button } from '@unit/ui'
import { ReceiptText } from 'lucide-react'
import type { ReactNode } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
  staticData: { access: 'public' },
})

interface Effect {
  code: string
  allowed: boolean
  result: ReactNode
}

function Home() {
  const { session, can } = useAccess()
  const { t } = useI18n()
  const viewer = t(session?.name ?? { zh: '没登录的人', en: 'signed-out visitors' })
  const orders = t({ zh: '订单', en: 'Orders' })
  const hidden = <span className="absent">{t({ zh: '不显示', en: 'Not shown' })}</span>
  const opens = can('orders.read')
  const refunds = can('orders.refund')

  const effects: Effect[] = [
    {
      code: "access: 'orders.read'",
      allowed: opens,
      result: opens
        ? t({ zh: '能打开订单页', en: 'Opens the orders page' })
        : t({ zh: '先转到登录页', en: 'Goes to sign-in first' }),
    },
    {
      code: "title: { zh: '订单', en: 'Orders' }",
      allowed: opens,
      result: (
        <span className="tab">{opens ? orders : t({ zh: '登录', en: 'Sign in' })}</span>
      ),
    },
    {
      code: 'menu: { order: 10, icon: ReceiptText }',
      allowed: opens,
      result: opens ? (
        <span className="menu-item">
          <ReceiptText />
          {orders}
        </span>
      ) : (
        hidden
      ),
    },
    {
      code: '<Button access="orders.refund">',
      allowed: refunds,
      result: refunds ? <Button>{t({ zh: '退款', en: 'Refund' })}</Button> : hidden,
    },
  ]

  return (
    <article className="home">
      <h1>
        {t({
          zh: '写好路由，菜单、权限和标题就都有了',
          en: 'Write the route. Menu, access and title come with it.',
        })}
      </h1>
      <p>
        {t({
          zh: 'unit-ui 是给 AI 写管理后台用的 React 框架。加一个页面只有一种写法，漏写权限或翻译，检查会当场报错。',
          en: 'unit-ui is a React framework for admin panels that AI writes. There is one way to add a page, and a missing permission or translation fails the check right away.',
        })}
      </p>
      <p className="entries">
        <Link to="/guide/start">{t({ zh: '开始使用', en: 'Get started' })}</Link>
        <a href="https://0x30.github.io/unit-ui/demo/">
          {t({ zh: '打开示例后台', en: 'Open the demo admin' })}
        </a>
        <a href="https://github.com/0x30/unit-ui">{'GitHub'}</a>
      </p>
      <table className="effects">
        <thead>
          <tr>
            <th scope="col">{t({ zh: '代码里写', en: 'In the code' })}</th>
            <th scope="col">{t({ zh: viewer + '看到的', en: 'Seen by ' + viewer })}</th>
          </tr>
        </thead>
        <tbody>
          {effects.map(({ code, allowed, result }) => (
            <tr key={code}>
              <th scope="row">
                <code>{code}</code>
              </th>
              {/* 结果变了就重新挂载，播放一次高亮 */}
              <td key={String(allowed)}>{result}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        {t({
          zh: '换一下顶部的账号、语言或主题色，右边这一列会跟着变。',
          en: 'Change the account, language or color at the top. The right column follows.',
        })}
      </p>
    </article>
  )
}
