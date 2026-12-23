import { createFileRoute } from '@tanstack/react-router'
import { useAccess } from '@unit/core'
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
  return <h1>你好，{useAccess().session?.name}</h1>
}
