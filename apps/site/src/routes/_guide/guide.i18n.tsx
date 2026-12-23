import { createFileRoute } from '@tanstack/react-router'
import { doc } from '@/doc.tsx'
import en from '@/docs/i18n.en.mdx'
import zh from '@/docs/i18n.zh.mdx'

export const Route = createFileRoute('/_guide/guide/i18n')({
  component: doc({ zh, en }),
  staticData: {
    access: 'public',
    title: { zh: '多语言', en: 'Languages' },
    menu: { order: 40 },
  },
})
