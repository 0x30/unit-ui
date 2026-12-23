import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_guide')({
  staticData: {
    access: 'public',
    title: { zh: '指南', en: 'Guide' },
    menu: { order: 10 },
  },
})
