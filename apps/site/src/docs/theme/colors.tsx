import { useI18n } from '@unit/core'
import type { Text } from '@unit/core'

const colors: Record<string, Text> = {
  '--color-canvas': { zh: '页面背景', en: 'Page background' },
  '--color-surface': { zh: '面板', en: 'Panels' },
  '--color-line': { zh: '边框和分隔线', en: 'Borders and dividers' },
  '--color-text': { zh: '正文', en: 'Body text' },
  '--color-muted': { zh: '次要文字', en: 'Secondary text' },
  '--color-accent': { zh: '主要按钮', en: 'Primary buttons' },
  '--color-on-accent': { zh: '主要按钮上的文字', en: 'Text on primary buttons' },
  '--color-accent-text': { zh: '链接和强调文字', en: 'Links and emphasis' },
  '--color-accent-soft': { zh: '选中项的背景', en: 'Background of the selected item' },
}

export default function Colors() {
  const { t } = useI18n()
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            <th>{t({ zh: '颜色', en: 'Color' })}</th>
            <th>{t({ zh: '变量', en: 'Variable' })}</th>
            <th>{t({ zh: '用在', en: 'Used for' })}</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(colors).map(([name, usage]) => (
            <tr key={name}>
              <td>
                <span className="color" style={{ background: `var(${name})` }} />
              </td>
              <td>
                <code>{name}</code>
              </td>
              <td>{t(usage)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
