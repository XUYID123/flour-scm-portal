import { request } from '@/utils/request'

export function getCart() {
  return request({ url: '/portal/cart', method: 'GET' })
}

export function addCartItem(data: Record<string, any>) {
  return request({ url: '/portal/cart/items', method: 'POST', data })
}
