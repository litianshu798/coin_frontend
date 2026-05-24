<template>
  <view class="draw-page">
    <view class="hero-card">
      <view class="hero-left">
        <view class="eyebrow">我也想求签！</view>
        <view class="hero-title">下单同款NFC生肖花钱磁吸手机支架！</view>
		<view class="hero-desc">实用的手机支架，每日碰一碰抽取零花签！</view>
		
		<view class="store-wrapper">
		  <!-- #ifdef MP-WEIXIN -->
		  <!-- <image @click="toStore" class="imgc" mode="widthFix" src="https://itemverse-1302328644.cos.ap-guangzhou.myqcloud.com/cards/storelogo.png" /> -->
		  <store-product product-id="10000352880996" appid='wx4bb8e22590c663c7'></store-product>
      <!-- #endif -->
		  <!-- #ifndef MP-WEIXIN -->
		  <view class="store-placeholder">
		    <view class="placeholder-title">请在微信小程序内打开以查看微信小店</view>
		    <view class="placeholder-desc">也可以在商城搜索“有围”或联系工作人员下单。</view>
		  </view>
		  <!-- #endif -->
		</view>
		
      </view>
    </view>

  </view>
</template>
	
<script>
	
	export default {
		data() {
			return {
				msg: ''
			}
		},
		onLoad(options) {
		},
		methods: {
			async toStore() {
				const productId = '10000352880996'
				uni.navigateTo({
					  url: `plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=${productId}`,
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
.imgc {
	width: 100%;
}

.draw-page {
  min-height: 100vh;
  padding: 40rpx 32rpx 80rpx;
  background: linear-gradient(180deg, #fff8f0 0%, #ffffff 50%, #fff4ed 100%);
  box-sizing: border-box;
  color: #2f1c11;
}

.hero-card {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 32rpx;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 32rpx;
  padding: 40rpx;
  box-shadow: 0 30rpx 80rpx rgba(255, 145, 86, 0.2);
  position: relative;
  overflow: hidden;
}

.hero-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 20% 20%, rgba(255, 214, 170, 0.4), transparent 65%);
  pointer-events: none;
}

.hero-left {
  flex: 1;
  min-width: 420rpx;
  position: relative;
  z-index: 1;
}

.hero-illustration {
  width: 260rpx;
  height: 260rpx;
  flex: none;
  margin-left: auto;
  z-index: 1;
}

.eyebrow {
  font-size: 26rpx;
  letter-spacing: 6rpx;
  color: #c46a2a;
  margin-bottom: 16rpx;
  text-transform: uppercase;
}

.hero-title {
  font-size: 48rpx;
  font-weight: 600;
  line-height: 1.4;
}

.hero-desc {
  margin-top: 12rpx;
  font-size: 28rpx;
  color: #7a4b32;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin-top: 32rpx;
}

.primary-btn,
.ghost-btn {
  padding: 0 48rpx;
  height: 92rpx;
  border-radius: 999rpx;
  font-size: 30rpx;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.primary-btn {
  background: linear-gradient(135deg, #ff8743, #ff4b2b);
  color: #fff;
  box-shadow: 0 14rpx 30rpx rgba(255, 126, 64, 0.45);
}

.primary-btn.is-loading {
  opacity: 0.7;
}

.ghost-btn {
  background: rgba(255, 122, 72, 0.12);
  color: #c0531d;
}

.hero-hint {
  margin-top: 24rpx;
  font-size: 26rpx;
  color: #8a5a3b;
}

.status-card,
.steps-card,
.fallback-card {
  margin-top: 36rpx;
  padding: 36rpx;
  border-radius: 32rpx;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.07);
}

.status-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24rpx;
}

.status-title {
  font-size: 34rpx;
  font-weight: 600;
}

.status-desc {
  color: #8a5a3b;
  margin-top: 4rpx;
  font-size: 26rpx;
}

.status-badge {
  padding: 10rpx 32rpx;
  border-radius: 999rpx;
  font-size: 26rpx;
  font-weight: 600;
}

.badge-idle {
  color: #b47039;
  background: rgba(255, 195, 143, 0.2);
}

.badge-warn {
  color: #c86422;
  background: rgba(255, 168, 92, 0.2);
}

.badge-info {
  color: #1f7a73;
  background: rgba(37, 160, 149, 0.18);
}

.badge-success {
  color: #1d8655;
  background: rgba(71, 207, 149, 0.18);
}

.badge-error {
  color: #c7443d;
  background: rgba(255, 140, 140, 0.2);
}

.status-body {
  margin-top: 28rpx;
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.status-row {
  display: flex;
  justify-content: space-between;
  gap: 24rpx;
}

.status-label {
  color: #a07452;
  font-size: 26rpx;
}

.status-value {
  font-size: 30rpx;
  color: #2f1c11;
  text-align: right;
  flex: 1;
}

.status-label.error,
.status-value.error {
  color: #c7443d;
}

.monospace {
  font-family: 'DIN Alternate', 'Menlo', monospace;
}

.log-list {
  margin-top: 18rpx;
  padding-top: 18rpx;
  border-top: 1px dashed rgba(0, 0, 0, 0.08);
}

.log-title {
  font-size: 26rpx;
  color: #a07452;
  margin-bottom: 12rpx;
}

.log-item {
  display: flex;
  gap: 16rpx;
  padding: 12rpx 0;
}

.log-time {
  color: #b08a6a;
  font-size: 24rpx;
}

.log-text {
  flex: 1;
  color: #513528;
  font-size: 26rpx;
}

.steps-title {
  font-size: 34rpx;
  font-weight: 600;
  margin-bottom: 28rpx;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200rpx, 1fr));
  gap: 24rpx;
}

.step-item {
  padding: 28rpx;
  border-radius: 28rpx;
  background: #fff8f4;
}

.step-index {
  font-size: 28rpx;
  font-weight: 600;
  color: #c0531d;
}

.step-name {
  font-size: 32rpx;
  font-weight: 600;
  margin: 10rpx 0;
}

.step-desc {
  color: #7a4b32;
  font-size: 26rpx;
  line-height: 1.6;
}

.fallback-header {
  margin-bottom: 24rpx;
}

.fallback-title {
  font-size: 36rpx;
  font-weight: 600;
}

.fallback-desc {
  margin-top: 6rpx;
  color: #7a4b32;
  font-size: 28rpx;
}

.store-wrapper {
  text-align: center;
  margin-top: 16rpx;
  border-radius: 28rpx;
  overflow: hidden;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.04);
}

:deep(store-home) {
  display: block;
  width: 100%;
  min-height: 480rpx;
  border-radius: 28rpx;
}

.store-placeholder {
  padding: 48rpx 32rpx;
  text-align: center;
}

.placeholder-title {
  font-size: 30rpx;
  font-weight: 600;
  margin-bottom: 12rpx;
}

.placeholder-desc {
  color: #795540;
  font-size: 26rpx;
}

.fallback-tips {
  margin-top: 32rpx;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220rpx, 1fr));
  gap: 20rpx;
}

.tip-item {
  padding: 24rpx;
  border-radius: 24rpx;
  background: #fff9f3;
}

.tip-title {
  font-size: 30rpx;
  font-weight: 600;
  margin-bottom: 6rpx;
}

.tip-desc {
  font-size: 26rpx;
  color: #7a4b32;
  line-height: 1.6;
}

@media screen and (max-width: 500px) {
  .hero-card {
    padding: 32rpx 24rpx;
  }

  .hero-left {
    min-width: 100%;
  }

  .hero-illustration {
    margin: 0 auto;
  }
}
</style>