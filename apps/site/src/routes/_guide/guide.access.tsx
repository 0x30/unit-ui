import { createFileRoute } from '@tanstack/react-router'
import { doc } from '@/doc.tsx'
import en from '@/docs/access.en.mdx'
import zh from '@/docs/access.zh.mdx'

export const Route = createFileRoute('/_guide/guide/access')({
  component: doc({ zh, en }),
  staticData: {
    access: 'public',
    title: { zh: '权限', en: 'Access' },
    menu: { order: 30 },
  },
})
