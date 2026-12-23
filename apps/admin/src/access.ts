import { defineAccess } from '@unit/core/access'

/** 后台的全部权限。新增权限只改这里。 */
export const access = defineAccess({
  orders: {
    label: { zh: '订单', en: 'Orders' },
    actions: {
      read: { zh: '查看订单', en: 'View orders' },
      refund: { zh: '退款', en: 'Refund' },
    },
  },
  roles: {
    label: { zh: '角色', en: 'Roles' },
    actions: { read: { zh: '查看角色', en: 'View roles' } },
  },
})
