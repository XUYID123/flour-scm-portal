<script setup lang="ts">
import { reactive } from 'vue'
import { portalLogin } from '@/api/auth'
import { setAccessToken } from '@/utils/auth'

const form = reactive({ username: 'client001', password: '123456' })

async function handleLogin() {
  try {
    const result: any = await portalLogin(form)
    const data = result?.data || result
    if (data?.token) setAccessToken(data.token)
    uni.switchTab({ url: '/pages/home/index' })
  } catch (error) {
    uni.showToast({ title: '当前仅完成登录骨架', icon: 'none' })
  }
}
</script>

<template>
  <view class="login-page">
    <view class="login-card">
      <view class="title">客户订货登录</view>
      <view class="subtitle">面粉经销商 B2B 订货端</view>
      <input v-model="form.username" class="input" placeholder="请输入客户账号" />
      <input v-model="form.password" class="input" password placeholder="请输入密码" />
      <button class="submit" @click="handleLogin">登录</button>
    </view>
  </view>
</template>

<style scoped>
.login-page { min-height: 100vh; padding: 80rpx 32rpx; background: linear-gradient(180deg, #fff7ed, #f6f7fb 55%); }
.login-card { padding: 40rpx 32rpx; border-radius: 28rpx; background: #fff; box-shadow: 0 18rpx 42rpx rgba(180, 83, 9, 0.12); }
.title { font-size: 40rpx; font-weight: 700; color: #92400e; }
.subtitle { margin: 16rpx 0 32rpx; color: #6b7280; font-size: 26rpx; }
.input { width: 100%; height: 88rpx; margin-bottom: 24rpx; padding: 0 24rpx; border-radius: 20rpx; background: #f9fafb; }
.submit { height: 88rpx; line-height: 88rpx; border-radius: 20rpx; background: #d97706; color: #fff; }
</style>
