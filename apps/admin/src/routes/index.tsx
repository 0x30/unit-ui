import { createFileRoute } from '@tanstack/react-router'
import { useAccess, useI18n } from '@unit/core'
import { House } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
  staticData: {
    access: 'signedIn',
    title: { zh: '首页', en: 'Home' },
    menu: { order: 0, icon: House },
  },
})

function Home() {
  const { t } = useI18n()
  const name = useAccess().session?.name ?? ''
  return <h1>{t({ zh: `你好，${name}`, en: `Hello, ${name}` })}</h1>
}
