import { createContext, use, useLayoutEffect } from 'react'
import type { ReactNode } from 'react'
import { usePreference } from './preference.ts'
import type { Text } from './register.ts'
import './theme.css'

const modes = ['system', 'light', 'dark'] as const

/** 明暗模式，system 表示跟随操作系统。 */
export type Mode = (typeof modes)[number]

/** 可选的主题色。color 写品牌色就行，深浅由框架按明暗模式调整。排在第一的是默认色。 */
export type Accents = Readonly<Record<string, { readonly label: Text; readonly color: string }>>

interface Theme {
  mode: Mode
  setMode: (mode: Mode) => void
  accent: string
  accents: Accents
  setAccent: (accent: string) => void
}

const ThemeContext = createContext<Theme | null>(null)

export function ThemeProvider({ accents, children }: { accents: Accents; children: ReactNode }) {
  const names = Object.keys(accents)
  const [mode, setMode] = usePreference('mode', modes, () => 'system')
  const [accent, setAccent] = usePreference('accent', names, () => names[0]!)
  const { color } = accents[accent]!
  useLayoutEffect(() => {
    const { dataset, style } = document.documentElement
    dataset.mode = mode
    style.setProperty('--brand', color)
  }, [mode, color])
  return (
    <ThemeContext value={{ mode, setMode, accent, accents, setAccent }}>{children}</ThemeContext>
  )
}

/** 明暗模式和主题色。写样式时直接用 theme.css 里的变量，不需要它。 */
export function useTheme(): Theme {
  const theme = use(ThemeContext)
  if (!theme) throw new Error('useTheme 只能在 createApp 创建的应用里使用')
  return theme
}
