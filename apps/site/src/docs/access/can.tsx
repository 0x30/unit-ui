import { useAccess, useI18n } from '@unit/core'

export default function RefundHint() {
  const { can } = useAccess()
  const { t } = useI18n()
  return (
    <span>
      {can('orders.refund')
        ? t({ zh: '退款会原路退回。', en: 'Refunds use the original payment method.' })
        : t({ zh: '需要退款时，请联系管理员。', en: 'Ask an admin to issue a refund.' })}
    </span>
  )
}
