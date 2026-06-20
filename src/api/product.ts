import { request } from '@/utils/request'

export function getProductCategories() {
  return request({ url: '/portal/products/categories', method: 'GET' })
}

export function getProducts(params?: Record<string, any>) {
  return request({ url: '/portal/products', method: 'GET', data: params })
}
