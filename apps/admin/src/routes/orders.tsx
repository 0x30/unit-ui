import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useAccess, useI18n } from '@unit/core'
import { ReceiptText } from 'lucide-react'
import { listOrders, refundOrder } from '@/orders.ts'

export const Route = createFileRoute('/orders')({
  loader: () => listOrders(),
  component: Orders,
  staticData: {
    access: 'orders.read',
    title: { zh: '订单', en: 'Orders' },
    menu: { order: 10, icon: ReceiptText },
  },
})

function Orders() {
  const { can } = useAccess()
  const { t } = useI18n()
  const { invalidate } = useRouter()
  const orders = Route.useLoaderData()
  return (
    <>
      <h1>{t({ zh: '订单', en: 'Orders' })}</h1>
      <table>
        <thead>
          <tr>
            <th>{t({ zh: '订单号', en: 'Order' })}</th>
            <th>{t({ zh: '客户', en: 'Customer' })}</th>
            <th>{t({ zh: '金额', en: 'Amount' })}</th>
            <th>{t({ zh: '状态', en: 'Status' })}</th>
            <th>{t({ zh: '操作', en: 'Actions' })}</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(({ id, customer, amount, refunded }) => (
            <tr key={id}>
              <td>{id}</td>
              <td>{customer}</td>
              <td>{amount}</td>
              <td>{t(refunded ? { zh: '已退款', en: 'Refunded' } : { zh: '已付款', en: 'Paid' })}</td>
              <td>
                {can('orders.refund') && !refunded && (
                  <button onClick={() => refundOrder(id).then(() => invalidate())}>
                    {t({ zh: '退款', en: 'Refund' })}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
