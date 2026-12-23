import { createFileRoute, useRouter } from '@tanstack/react-router'
import { useAccess } from '@unit/core'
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
  const { invalidate } = useRouter()
  const orders = Route.useLoaderData()
  return (
    <>
      <h1>订单</h1>
      <table>
        <thead>
          <tr>
            <th>订单号</th>
            <th>客户</th>
            <th>金额</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(({ id, customer, amount, refunded }) => (
            <tr key={id}>
              <td>{id}</td>
              <td>{customer}</td>
              <td>{amount}</td>
              <td>{refunded ? '已退款' : '已付款'}</td>
              <td>
                {can('orders.refund') && !refunded && (
                  <button onClick={() => refundOrder(id).then(() => invalidate())}>退款</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
