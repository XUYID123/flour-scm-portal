const ACCESS_TOKEN_KEY = 'flour_portal_access_token'

export function getAccessToken() {
  return uni.getStorageSync(ACCESS_TOKEN_KEY) || ''
}

export function setAccessToken(token: string) {
  uni.setStorageSync(ACCESS_TOKEN_KEY, token)
}

export function clearAccessToken() {
  uni.removeStorageSync(ACCESS_TOKEN_KEY)
}
