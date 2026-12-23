import { createFileRoute } from '@tanstack/react-router'
import { Settings } from 'lucide-react'

// 下划线开头的目录是菜单分组，不会出现在地址里
export const Route = createFileRoute('/_settings')({
  staticData: {
    access: 'signedIn',
    title: { zh: '系统设置', en: 'Settings' },
    menu: { order: 90, icon: Settings },
  },
})
