// @vitest-environment happy-dom
import { createRoot } from 'react-dom/client'
import { beforeEach, expect, test, vi } from 'vitest'
import { ThemeProvider, useTheme } from '../src/theme.tsx'

beforeEach(() => localStorage.clear())

const accents = {
  petrol: { label: { zh: '石油蓝' }, color: '#0b6e7f' },
  rust: { label: { zh: '铁锈红' }, color: '#b4532a' },
}

function Panel() {
  const { mode, setMode, accent, setAccent } = useTheme()
  const change = () => {
    setMode('dark')
    setAccent('rust')
  }
  return (
    <button onClick={change}>
      {mode} {accent}
    </button>
  )
}

function open() {
  const container = document.createElement('div')
  createRoot(container).render(
    <ThemeProvider accents={accents}>
      <Panel />
    </ThemeProvider>,
  )
  const shows = (text: string) => vi.waitFor(() => expect(container.textContent).toBe(text))
  return { container, shows }
}

function applied() {
  const { dataset, style } = document.documentElement
  return [dataset.mode, style.getPropertyValue('--brand')]
}

test('默认跟随系统，用第一个主题色', async () => {
  await open().shows('system petrol')
  expect(applied()).toEqual(['system', '#0b6e7f'])
})

test('切换后立即生效，下次打开仍然有效', async () => {
  const { container, shows } = open()
  await shows('system petrol')
  container.querySelector('button')?.click()
  await shows('dark rust')
  expect(applied()).toEqual(['dark', '#b4532a'])
  await open().shows('dark rust')
})
