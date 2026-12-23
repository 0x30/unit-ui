import { defineAccess } from '@unit/core/access'

/** 文档里的示例用到的权限。 */
export const access = defineAccess({
  orders: {
    label: { zh: '订单', en: 'Orders' },
    actions: {
      read: { zh: '查看订单', en: 'View orders' },
      refund: { zh: '退款', en: 'Refund' },
    },
  },
})
