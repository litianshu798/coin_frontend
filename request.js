export default class Request {
    http(param) {
        // 请求参数
        var url = param.url,
            method = param.method,
            header = {},
            data = param.data || {},
            token = param.token || "",
            hideLoading = param.hideLoading || false,
			authorization = param.authorization;
			var requestUrl = url;

			// #ifdef MP-WEIXIN || MP-XHS || MP-TOUTIAO || MP-QQ || APP
				let baseUrl = 'https://coin.8ilx.com'
				let crmUrl = 'https://coin.8ilx.com'
				let webSocket = 'ws://43.138.191.40:2025'
				
				// let baseUrl = 'https://8isadev.8ilx.com'
				// let webSocket = 'wss://socketdev.8ilx.com'
				
				// let baseUrl = 'http://127.0.0.1:3457'
				// let webSocket = 'http://localhost:9000'
				// let baseUrl = 'http://150.109.18.222:1001'
				// let webSocket = 'http://localhost:9001'
				if(url.includes('/api')) {
					requestUrl = url.replace(/^\/api/, baseUrl)
				} else if(url.includes('/socket.io')) {
					requestUrl = url.replace(/^\/socket.io/, webSocket)
				}
			// #endif
		
        
       //拼接完整请求地址（根据环境切换）
       // var requestUrl = operate.api() + url;

        //请求方式:GET或POST(POST需配置
        // header: {'content-type' : "application/x-www-form-urlencoded"},)
        if (method) {
            method = method.toUpperCase(); //小写改为大写
            header = {
                'content-type': "application/json",
            	'Authorization': 'Bearer ' + uni.getStorageSync('access_token')
            };
			if(authorization) {
				header.Authorization = authorization
			}
        }

        //加载圈
        if (!hideLoading) {
            uni.showLoading({
                title: '加载中...'
            });
        }
        // 返回promise
        return new Promise((resolve, reject) => {
            // 请求
            uni.request({
                url: requestUrl,
                data: data,
                method: method,
                header: header,
				timeout: 180000,
                success: (res) => {
					if(res.statusCode == 401) {
						uni.clearStorageSync()
						uni.showToast({
						    title: "请先登录 / Please login",
						    icon: 'none'
						});
						try {
							let curPage = getCurrentPages()
							let route = curPage[curPage.length - 1].route;
							let params = curPage[curPage.length - 1].options;
							let query = ''
							let keys = Object.keys(params)
							if (keys.length > 0) {
								query = keys.reduce((pre, cur) => {
									return pre + cur + '=' + params[cur] + '&';
								}, '?').slice(0, -1)
							}
							uni.setStorageSync('current_url', route + query)
						} catch (e) {
							console.warn(e)
						}
						// 统一跳转到登录页
						uni.reLaunch({
							url: '/pages/login/index'
						})
						return
					} else if(res.statusCode == 429) {
						uni.showToast({
						    title: "当前访问太火爆啦，让我缓缓 T_T",
						    icon: 'none'
						});
					} else
                    // 判断 请求api 格式是否正确
                    // if (res.statusCode && ![200, 201].includes(res.statusCode)) {
                    //     // uni.showToast({
                    //     //     title: "api错误" + res.errMsg,
                    //     //     icon: 'none'
                    //     // });
                    //     return;
                    // }
                    // 将结果抛出
                    resolve(res.data)
                },
                //请求失败
                fail: (e) => {
                    // uni.showToast({
                    //     title: "" + e?.data?.msg,
                    //     icon: 'none'
                    // });
                    resolve(e?.data);
                },
                //请求完成
                complete() {
                    //隐藏加载
                    if (!hideLoading) {
                        uni.hideLoading();
                    }
                    resolve();
                    return;
                }
            })
        })
    }
}