import { createContext, use, useLayoutEffect } from 'react'
import type { ReactNode } from 'react'
import { usePreference } from './preference.ts'
import type { Locale, Text } from './register.ts'

/** 支持的语言和它自己的名字，如 { zh: '中文', en: 'English' }。排在第一的是默认语言。 */
export type Locales = Readonly<Record<Locale, string>>

interface I18n {
  locale: Locale
  locales: Locales
  setLocale: (locale: Locale) => void
  /** 取当前语言的文字。数量、名字这类会变的内容，直接写进模板字符串。 */
  t: (text: Text) => string
}

const I18nContext = createContext<I18n | null>(null)

/** 按浏览器的语言偏好依次找，都不支持就用默认语言。 */
function preferred(codes: readonly Locale[]): Locale {
  for (const tag of navigator.languages) {
    const match = codes.find((code) => tag === code || tag.startsWith(`${code}-`))
    if (match) return match
  }
  return codes[0]!
}

export function I18nProvider({ locales, children }: { locales: Locales; children: ReactNode }) {
  const codes = Object.keys(locales) as Locale[]
  const [locale, setLocale] = usePreference('locale', codes, () => preferred(codes))
  useLayoutEffect(() => {
    document.documentElement.lang = locale
  }, [locale])
  const t = (text: Text) => text[locale] as string
  return <I18nContext value={{ locale, locales, setLocale, t }}>{children}</I18nContext>
}

/** 当前语言和翻译，页面和组件都从这里取。 */
export function useI18n(): I18n {
  const i18n = use(I18nContext)
  if (!i18n) throw new Error('useI18n 只能在 createApp 创建的应用里使用')
  return i18n
}
