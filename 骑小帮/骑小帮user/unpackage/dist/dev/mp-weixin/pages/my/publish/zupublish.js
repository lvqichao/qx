"use strict";
const common_vendor = require("../../../common/vendor.js");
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
  __name: "zupublish",
  setup(__props) {
    const ches = common_vendor.ref([]);
    const userInfo = common_vendor.ref();
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const toCreatChe = () => {
      common_vendor.index.navigateTo({
        url: "/pages/my/publish/addchelist"
      });
    };
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/publish/zupublish.vue:74", "初始化失败:", error);
      }
    });
    const editche = (index) => {
      common_vendor.index.__f__("log", "at pages/my/publish/zupublish.vue:78", ches.value[index]);
      const letid = ches.value[index].id;
      common_vendor.index.navigateTo({
        url: `/pages/my/publish/addchelist?edit=true&letid=${letid}`
      });
    };
    const goback = () => {
      common_vendor.index.redirectTo({
        url: "/pages/my/publish/index"
      });
    };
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
        e: common_vendor.f(ches.value, (item, index, i0) => {
          return common_vendor.e({
            a: item.img,
            b: item.state
          }, item.state ? {} : {}, {
            c: common_vendor.t(item.name),
            d: common_vendor.t(item.price),
            e: index,
            f: common_vendor.o(($event) => editche(index), index)
          });
        }),
        f: common_vendor.o(toCreatChe),
        g: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-ff5b98ad"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/publish/zupublish.js.map
