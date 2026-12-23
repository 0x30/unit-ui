import { createFileRoute } from '@tanstack/react-router'
import { doc } from '@/doc.tsx'
import en from '@/docs/routes.en.mdx'
import zh from '@/docs/routes.zh.mdx'

export const Route = createFileRoute('/_guide/guide/routes')({
  component: doc({ zh, en }),
  staticData: {
    access: 'public',
    title: { zh: '路由和菜单', en: 'Routes and menu' },
    menu: { order: 20 },
  },
})
