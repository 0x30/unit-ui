export interface Order {
  id: string
  customer: string
  amount: number
  refunded: boolean
}

// 示例数据，刷新页面后恢复
const orders: Order[] = [
  { id: 'A1024', customer: '林晓', amount: 268, refunded: false },
  { id: 'A1023', customer: '周明', amount: 1290, refunded: false },
  { id: 'A1022', customer: '陈雨', amount: 86, refunded: true },
]

export async function listOrders(): Promise<Order[]> {
  return structuredClone(orders)
}

export async function refundOrder(id: string): Promise<void> {
  const order = orders.find((item) => item.id === id)
  if (!order) throw new Error('没有订单 ' + id)
  order.refunded = true
}
