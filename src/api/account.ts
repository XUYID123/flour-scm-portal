import { request } from '@/utils/request'

export function getAccount() {
  return request({ url: '/portal/account', method: 'GET' })
}
