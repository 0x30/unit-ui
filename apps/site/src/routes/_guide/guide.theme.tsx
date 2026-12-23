import { createFileRoute } from '@tanstack/react-router'
import { doc } from '@/doc.tsx'
import en from '@/docs/theme.en.mdx'
import zh from '@/docs/theme.zh.mdx'

export const Route = createFileRoute('/_guide/guide/theme')({
  component: doc({ zh, en }),
  staticData: {
    access: 'public',
    title: { zh: '主题', en: 'Themes' },
    menu: { order: 50 },
  },
})
