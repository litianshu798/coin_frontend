"use strict";
const common_vendor = require("./common/vendor.js");
class Request {
  http(param) {
    var url = param.url, method = param.method, header = {}, data = param.data || {};
    param.token || "";
    var hideLoading = param.hideLoading || false, authorization = param.authorization;
    var requestUrl = url;
    let baseUrl = "https://coin.8ilx.com";
    let webSocket = "ws://43.138.191.40:2025";
    if (url.includes("/api")) {
      requestUrl = url.replace(/^\/api/, baseUrl);
    } else if (url.includes("/socket.io")) {
      requestUrl = url.replace(/^\/socket.io/, webSocket);
    }
    if (method) {
      method = method.toUpperCase();
      header = {
        "content-type": "application/json",
        "Authorization": "Bearer " + common_vendor.index.getStorageSync("access_token")
      };
      if (authorization) {
        header.Authorization = authorization;
      }
    }
    if (!hideLoading) {
      common_vendor.index.showLoading({
        title: "加载中..."
      });
    }
    return new Promise((resolve, reject) => {
      common_vendor.index.request({
        url: requestUrl,
        data,
        method,
        header,
        timeout: 18e4,
        success: (res) => {
          if (res.statusCode == 401) {
            common_vendor.index.clearStorageSync();
            common_vendor.index.showToast({
              title: "请先登录 / Please login",
              icon: "none"
            });
            try {
              let curPage = getCurrentPages();
              let route = curPage[curPage.length - 1].route;
              let params = curPage[curPage.length - 1].options;
              let query = "";
              let keys = Object.keys(params);
              if (keys.length > 0) {
                query = keys.reduce((pre, cur) => {
                  return pre + cur + "=" + params[cur] + "&";
                }, "?").slice(0, -1);
              }
              common_vendor.index.setStorageSync("current_url", route + query);
            } catch (e) {
              common_vendor.index.__f__("warn", "at request.js:84", e);
            }
            common_vendor.index.reLaunch({
              url: "/pages/login/index"
            });
            return;
          } else if (res.statusCode == 429) {
            common_vendor.index.showToast({
              title: "当前访问太火爆啦，让我缓缓 T_T",
              icon: "none"
            });
          } else
            resolve(res.data);
        },
        //请求失败
        fail: (e) => {
          resolve(e == null ? void 0 : e.data);
        },
        //请求完成
        complete() {
          if (!hideLoading) {
            common_vendor.index.hideLoading();
          }
          resolve();
          return;
        }
      });
    });
  }
}
exports.Request = Request;
//# sourceMappingURL=../.sourcemap/mp-weixin/request.js.map
