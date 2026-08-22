"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_product = require("../../../service/sys/product.js");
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
    const userInfo = common_vendor.ref();
    const Ownlists = common_vendor.ref();
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const getproductOwnlist = async () => {
      const res = await service_sys_product.productOwnlist({
        shopid: userInfo.value
      });
      if (res.data.code === "200") {
        Ownlists.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/my/myshop/index.vue:32", "商品列表", Ownlists.value);
      }
    };
    const goback = () => {
      common_vendor.index.switchTab({
        url: "/pages/my/index"
      });
    };
    const toAddgoods = () => {
    };
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          getproductOwnlist();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/myshop/index.vue:56", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myshop/index.vue:59", "初始化失败:", error);
      }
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
        e: `${common_vendor.unref(config_config.baseimg)}/add.png`,
        f: common_vendor.o(toAddgoods),
        g: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-5e902117"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/myshop/index.js.map
