import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_components')({
  staticData: {
    access: 'public',
    title: { zh: '组件', en: 'Components' },
    menu: { order: 20 },
  },
})
