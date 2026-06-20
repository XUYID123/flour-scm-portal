import { request } from '@/utils/request'

export function createOrder(data: Record<string, any>) {
  return request({ url: '/portal/orders', method: 'POST', data })
}

export function getOrders() {
  return request({ url: '/portal/orders', method: 'GET' })
}
