import { useI18n, useTheme } from '@unit/core'
import type { Mode, Text } from '@unit/core'

const modes: Record<Mode, Text> = {
  system: { zh: '跟随系统', en: 'System' },
  light: { zh: '浅色', en: 'Light' },
  dark: { zh: '深色', en: 'Dark' },
}

export function ThemeSelect() {
  const { mode, setMode, accent, accents, setAccent } = useTheme()
  const { t } = useI18n()
  return (
    <>
      <select
        aria-label={t({ zh: '明暗', en: 'Appearance' })}
        value={mode}
        onChange={(event) => setMode(event.target.value as Mode)}
      >
        {Object.entries(modes).map(([value, label]) => (
          <option key={value} value={value}>
            {t(label)}
          </option>
        ))}
      </select>
      <div role="radiogroup" aria-label={t({ zh: '主题色', en: 'Accent color' })}>
        {Object.entries(accents).map(([name, { label, color }]) => (
          <input
            key={name}
            className="swatch"
            type="radio"
            name="accent"
            aria-label={t(label)}
            title={t(label)}
            style={{ color }}
            checked={name === accent}
            onChange={() => setAccent(name)}
          />
        ))}
      </div>
    </>
  )
}
