"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      msg: ""
    };
  },
  onLoad(options) {
  },
  methods: {
    async toStore() {
      const productId = "10000352880996";
      common_vendor.index.navigateTo({
        url: `plugin-private://wx34345ae5855f892d/pages/productDetail/productDetail?productId=${productId}`
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {};
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-72124f9b"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/homepage/draw.js.map
