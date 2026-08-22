"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_shop = require("../../service/sys/shop.js");
const _sfc_main = {
  __name: "allpinpai",
  setup(__props) {
    const pinpaiLists = common_vendor.ref([]);
    const shopbrands = async () => {
      const res = await service_sys_shop.shopBrand({});
      if (res.data.code === "200") {
        pinpaiLists.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/index/allpinpai.vue:22", "品牌列表", pinpaiLists.value);
      }
    };
    const handleBrandClick = (brand) => {
      common_vendor.index.__f__("log", "at pages/index/allpinpai.vue:27", "选中品牌:", brand.id, brand.name);
      common_vendor.index.navigateTo({
        url: `/pages/index/singlepinpai?id=${brand.id}&from=allpinpai`
      });
    };
    common_vendor.onMounted(() => {
      shopbrands();
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(pinpaiLists.value, (item, index, i0) => {
          return {
            a: item.logo,
            b: item.name,
            c: common_vendor.t(item.name),
            d: index,
            e: common_vendor.o(($event) => handleBrandClick(item), index)
          };
        }),
        b: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f15d5afe"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/allpinpai.js.map
