import { request } from '@/utils/request'

export function portalLogin(data: { username: string; password: string }) {
  return request({ url: '/portal/auth/login', method: 'POST', data, auth: false })
}
