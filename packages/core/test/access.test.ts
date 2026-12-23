import { expect, expectTypeOf, test } from 'vitest'
import { can, defineAccess } from '../src/access.ts'

const access = defineAccess({
  orders: {
    label: { zh: '订单', en: 'Orders' },
    actions: {
      read: { zh: '查看订单', en: 'View orders' },
      refund: { zh: '退款', en: 'Refund' },
    },
  },
  roles: {
    label: { zh: '角色', en: 'Roles' },
    actions: { write: { zh: '编辑角色', en: 'Edit roles' } },
  },
})

test('声明一次，得到权限码和分组清单', () => {
  expect(access.codes).toEqual(['orders.read', 'orders.refund', 'roles.write'])
  expect(access.groups[0]).toEqual({
    module: 'orders',
    label: { zh: '订单', en: 'Orders' },
    permissions: [
      { code: 'orders.read', label: { zh: '查看订单', en: 'View orders' } },
      { code: 'orders.refund', label: { zh: '退款', en: 'Refund' } },
    ],
  })
  expectTypeOf(access.codes).toEqualTypeOf<
    readonly ('orders.read' | 'orders.refund' | 'roles.write')[]
  >()
})

const guest = null
const clerk = { permissions: ['orders.read'] }

test.each([
  ['未登录', guest, 'public', true],
  ['未登录', guest, 'signedIn', false],
  ['未登录', guest, 'orders.read', false],
  ['店员', clerk, 'public', true],
  ['店员', clerk, 'signedIn', true],
  ['店员', clerk, 'orders.read', true],
  ['店员', clerk, 'orders.refund', false],
  ['店员', clerk, 'orders', false],
])('%s（%o）访问 %s 的结果是 %s', (_name, session, requirement, expected) => {
  expect(can(session, requirement)).toBe(expected)
})
