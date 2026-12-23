import { useAccess, useI18n } from '@unit/core'
import { accounts, switchAccount } from '@/session.ts'

export function AccountSelect() {
  const { session, refresh } = useAccess()
  const { t } = useI18n()
  return (
    <select
      className="unit-select"
      aria-label={t({ zh: '账号', en: 'Account' })}
      value={session?.id ?? 'guest'}
      onChange={(event) => switchAccount(event.target.value).then(refresh)}
    >
      {accounts.map(({ id, name }) => (
        <option key={id} value={id}>
          {t(name)}
        </option>
      ))}
      <option value="guest">{t({ zh: '未登录', en: 'Signed out' })}</option>
    </select>
  )
}
