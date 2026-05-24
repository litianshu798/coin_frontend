"use strict";
const common_vendor = require("../../common/vendor.js");
const request$1 = require("../../request.js");
const common_assets = require("../../common/assets.js");
const request = new request$1.Request().http;
const _sfc_main = {
  data() {
    return {
      msg: ""
    };
  },
  onLoad(options) {
    if (!options.uid) {
      this.msg = "请触碰正确的设备";
      return;
    }
    this.loadItemverse(options.uid);
  },
  methods: {
    async loadItemverse(uid) {
      const res_data = await request({
        url: "/api/items/find-by-uid",
        method: "POST",
        data: { uid, type: "zodiactoken" },
        hideLoading: true
      });
      if (res_data == null ? void 0 : res_data.uid) {
        common_vendor.index.setStorageSync("item", res_data);
        const goto = "/pages/birth/birthpage";
        if (res_data.active) {
          common_vendor.index.redirectTo({
            url: "/pages/homepage/homepage"
          });
        }
        common_vendor.index.redirectTo({
          url: goto + "?uid=" + res_data.uid
        });
      } else {
        this.msg = "设备ID不存在";
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$1,
    b: common_vendor.t($data.msg)
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
