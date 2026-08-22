"use strict";
const common_vendor = require("../../common/vendor.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
const utils_auth = require("../../utils/auth.js");
if (!Array) {
  const _easycom_cc_myTabbar2 = common_vendor.resolveComponent("cc-myTabbar");
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  (_easycom_cc_myTabbar2 + _easycom_up_icon2)();
}
const _easycom_cc_myTabbar = () => "../../uni_modules/cc-myTabbar/components/cc-myTabbar/cc-myTabbar.js";
const _easycom_up_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  (_easycom_cc_myTabbar + _easycom_up_icon)();
}
const _sfc_main = {
  __name: "helped",
  setup(__props) {
    common_vendor.onReady(() => {
      common_vendor.index.hideTabBar();
    });
    common_vendor.onShareAppMessage(() => {
      return {
        title: "骑小帮商家端",
        path: "/pages/help/helped"
      };
    });
    common_vendor.onShareTimeline(() => {
      return {
        title: "骑小帮商家端"
      };
    });
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const topublish = async (url) => {
      const isLogin = await utils_auth.requireLogin();
      if (!isLogin)
        return;
      common_vendor.index.navigateTo({
        url
      });
    };
    common_vendor.onMounted(() => {
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          tabBarShow: 2
        }),
        b: common_vendor.unref(whiteHeight) + "px",
        c: common_vendor.unref(titleHeight) + "px",
        d: common_vendor.p({
          name: "hourglass-half-fill",
          color: "#fff",
          size: "28"
        }),
        e: common_vendor.o(($event) => topublish("/pages/help/index")),
        f: common_vendor.p({
          name: "order",
          color: "#fff",
          size: "28"
        }),
        g: common_vendor.o(($event) => topublish("/pages/my/jieorder/jieorder")),
        h: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-e83d9ab9"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/help/helped.js.map
