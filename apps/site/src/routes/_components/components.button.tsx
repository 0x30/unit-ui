import { createFileRoute } from '@tanstack/react-router'
import { doc } from '@/doc.tsx'
import en from '@/docs/button.en.mdx'
import zh from '@/docs/button.zh.mdx'

export const Route = createFileRoute('/_components/components/button')({
  component: doc({ zh, en }),
  staticData: {
    access: 'public',
    title: { zh: '按钮', en: 'Button' },
    menu: { order: 10 },
  },
})
