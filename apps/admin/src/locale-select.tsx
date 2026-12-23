import { useI18n } from '@unit/core'
import type { Locale } from '@unit/core'

export function LocaleSelect() {
  const { locale, locales, setLocale, t } = useI18n()
  return (
    <select
      aria-label={t({ zh: '语言', en: 'Language' })}
      value={locale}
      onChange={(event) => setLocale(event.target.value as Locale)}
    >
      {Object.entries(locales).map(([code, name]) => (
        <option key={code} value={code}>
          {name}
        </option>
      ))}
    </select>
  )
}
