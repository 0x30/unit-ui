import type { Permission, Text } from '@unit/core'
import { access } from './access.ts'

interface Account {
  id: string
  name: Text
  permissions: readonly Permission[]
}

/** 顶栏可以切换的账号，用来看不同权限下的效果。 */
export const accounts: readonly Account[] = [
  { id: 'admin', name: { zh: '管理员', en: 'Admin' }, permissions: access.codes },
  { id: 'support', name: { zh: '客服', en: 'Support' }, permissions: ['orders.read'] },
]

const KEY = 'unit-site.account'

export async function init(): Promise<Account | null> {
  const id = localStorage.getItem(KEY) ?? 'admin'
  return accounts.find((account) => account.id === id) ?? null
}

export async function switchAccount(id: string): Promise<void> {
  localStorage.setItem(KEY, id)
}
