import { clearAccessToken, getAccessToken } from './auth'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

interface RequestOptions extends UniApp.RequestOptions {
  auth?: boolean
}

export function request<T>(options: RequestOptions) {
  return new Promise<T>((resolve, reject) => {
    const token = getAccessToken()
    const headers: Record<string, any> = { ...(options.header || {}) }
    if (options.auth !== false && token) {
      headers.Authorization = 'Bearer ' + token
    }

    uni.request({
      ...options,
      url: BASE_URL + options.url,
      header: headers,
      success: (response) => {
        if (response.statusCode === 401) {
          console.warn('401 received, refresh token logic is reserved for next step.')
          clearAccessToken()
          uni.reLaunch({ url: '/pages/login/index' })
          reject(response)
          return
        }
        resolve(response.data as T)
      },
      fail: reject
    })
  })
}
