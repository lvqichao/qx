"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const goback = () => {
      common_vendor.index.switchTab({
        url: "/pages/my/index"
      });
    };
    const topublish = (url) => {
      common_vendor.index.redirectTo({
        url
      });
    };
    common_vendor.onMounted(() => {
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: common_vendor.unref(titleHeight) + "px",
        e: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        f: common_vendor.o(($event) => topublish("/pages/my/publish/zhaopublish")),
        g: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-d87adcf1"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/publish/index.js.map
