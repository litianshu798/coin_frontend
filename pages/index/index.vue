<template>
	<view class="content">
		<image class="logo" src="/static/logo.png"></image>
		<view>
			{{ msg }}
		</view>
	</view>
</template>

<script>
import Request from '../../request.js'
const request = new Request().http

	export default {
		data() {
			return {
				msg: ''
			}
		},
		onLoad(options) {
			// if(!options?.uid) {
			// 	options.uid = '81b6dadd-28c5-4ba8-b306-9944c857e2af'
			// }
			if(!options.uid) {
				this.msg = '请触碰正确的设备'
				return
			}
			this.loadItemverse(options.uid)
		},
		methods: {
			async loadItemverse(uid) {
				const res_data = await request({
					url: "/api/items/find-by-uid",
					method: "POST",
					data: { uid, type: 'zodiactoken' },
					hideLoading: true
				})
				if(res_data?.uid) {
					uni.setStorageSync('item', res_data)
					const goto = '/pages/birth/birthpage'
					if(res_data.active) {
						uni.redirectTo({
							url: '/pages/homepage/homepage'
						})
					}
					uni.redirectTo({
						url: (goto + '?uid=' + res_data.uid)
					})
				} else {
					this.msg = '设备ID不存在'
				}
			}
		}
	}
</script>

<style lang="scss">
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.logo {
		height: 200rpx;
		width: 200rpx;
		margin-top: 200rpx;
		margin-left: auto;
		margin-right: auto;
		margin-bottom: 50rpx;
	}
</style>
