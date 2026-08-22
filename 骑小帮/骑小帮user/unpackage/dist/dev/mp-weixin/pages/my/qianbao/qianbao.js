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
  __name: "qianbao",
  setup(__props) {
    let allMoney = common_vendor.ref(345);
    let tiMoney = common_vendor.ref();
    let tixianTo = common_vendor.ref(null);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const goback = () => {
      common_vendor.index.switchTab({
        url: "/pages/my/index"
      });
    };
    const allTiXian = () => {
      tiMoney.value = allMoney.value;
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#fff",
          name: "arrow-left"
        }),
        d: common_vendor.unref(titleHeight) + "px",
        e: common_vendor.t(common_vendor.unref(allMoney)),
        f: common_vendor.unref(tiMoney),
        g: common_vendor.o(($event) => common_vendor.isRef(tiMoney) ? tiMoney.value = $event.detail.value : tiMoney = $event.detail.value),
        h: common_vendor.o(allTiXian),
        i: common_vendor.t(common_vendor.unref(tixianTo)),
        j: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        k: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-c058761c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/qianbao/qianbao.js.map
