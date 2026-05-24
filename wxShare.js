export default {
    data() {
        return {
            share: {
				title: '今日零花签',
				path: '/pages/homepage/homepage'
            }
        }
    },
    // 发送给朋友
    onShareAppMessage(res) {
        return this.share;
    },
    //分享到朋友圈
    onShareTimeline(res) {
		return this.share;
    }
}
