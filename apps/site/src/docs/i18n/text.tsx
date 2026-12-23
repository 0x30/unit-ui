import { useI18n } from '@unit/core'

export default function NewOrders() {
  const { t } = useI18n()
  const count = 3
  return <span>{t({ zh: `${count} 个新订单`, en: `${count} new orders` })}</span>
}
