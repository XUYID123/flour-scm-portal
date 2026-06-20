<template>
  <view class="page">
    <view class="hero">
      <view class="title">客户订货首页</view>
      <view class="desc">后续这里接入分类导航、热销推荐、活动横幅与快捷下单入口。</view>
    </view>
    <view class="section">
      <view class="section-title">商品分类</view>
      <view class="grid">
        <view v-for="item in ['高筋面粉','中筋面粉','低筋面粉','专用粉']" :key="item" class="card">{{ item }}</view>
      </view>
    </view>
  </view>
</template>

<style scoped>
.page { padding: 24rpx; }
.hero { padding: 32rpx; border-radius: 28rpx; background: linear-gradient(135deg, #f59e0b, #f97316); color: #fff; }
.title { font-size: 38rpx; font-weight: 700; }
.desc { margin-top: 12rpx; font-size: 26rpx; opacity: 0.92; }
.section { margin-top: 24rpx; }
.section-title { margin-bottom: 16rpx; font-weight: 600; }
.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16rpx; }
.card { padding: 28rpx; border-radius: 20rpx; background: #fff; text-align: center; }
</style>
