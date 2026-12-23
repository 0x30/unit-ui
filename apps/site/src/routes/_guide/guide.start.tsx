import { createFileRoute } from '@tanstack/react-router'
import { doc } from '@/doc.tsx'
import en from '@/docs/start.en.mdx'
import zh from '@/docs/start.zh.mdx'

export const Route = createFileRoute('/_guide/guide/start')({
  component: doc({ zh, en }),
  staticData: {
    access: 'public',
    title: { zh: '开始使用', en: 'Getting started' },
    menu: { order: 10 },
  },
})
