import type { Permission } from '@unit/core'
import { access } from './access.ts'

interface Account {
  name: string
  permissions: readonly Permission[]
}

// 示例账号存在浏览器里。接后端时，把下面三个函数换成请求接口
const accounts: Record<string, Account> = {
  admin: { name: 'Ada', permissions: access.codes },
  support: { name: 'Ben', permissions: ['orders.read'] },
}

const KEY = 'unit-admin.account'

export async function init(): Promise<Account | null> {
  return accounts[localStorage.getItem(KEY) ?? ''] ?? null
}

export async function signIn(account: string): Promise<void> {
  localStorage.setItem(KEY, account)
}

export async function signOut(): Promise<void> {
  localStorage.removeItem(KEY)
}
