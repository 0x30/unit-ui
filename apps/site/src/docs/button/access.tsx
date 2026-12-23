import { useI18n } from '@unit/core'
import { Button } from '@unit/ui'

export default function Refund() {
  const { t } = useI18n()
  return <Button access="orders.refund">{t({ zh: '退款', en: 'Refund' })}</Button>
}
