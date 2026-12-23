import { Link } from '@tanstack/react-router'
import type { AnyRoute } from '@tanstack/react-router'
import { useI18n } from '@unit/core'
import type { AppOptions } from '@unit/core'
import { Button } from '@unit/ui'

type Views = AppOptions<AnyRoute>['views']

const Pending: Views['pending'] = () => {
  const { t } = useI18n()
  return <p>{t({ zh: '加载中…', en: 'Loading…' })}</p>
}

const Failed: Views['error'] = ({ error, retry }) => {
  const { t } = useI18n()
  return (
    <section role="alert">
      <h1>{t({ zh: '页面没有加载出来', en: 'This page didn’t load' })}</h1>
      <p>{error.message}</p>
      <Button onClick={retry}>{t({ zh: '重试', en: 'Try again' })}</Button>
    </section>
  )
}

const NotFound: Views['notFound'] = () => {
  const { t } = useI18n()
  return (
    <section>
      <h1>{t({ zh: '没有找到这个页面', en: 'Page not found' })}</h1>
      <Link to="/">{t({ zh: '回到首页', en: 'Back to home' })}</Link>
    </section>
  )
}

const Forbidden: Views['forbidden'] = () => {
  const { t } = useI18n()
  return (
    <section>
      <h1>{t({ zh: '当前账号打不开这个页面', en: 'This account can’t open this page' })}</h1>
      <p>
        {t({
          zh: '在顶部把账号换成管理员，就能看到它。',
          en: 'Switch the account at the top to Admin to see it.',
        })}
      </p>
    </section>
  )
}

export const views: Views = {
  pending: Pending,
  error: Failed,
  notFound: NotFound,
  forbidden: Forbidden,
}
