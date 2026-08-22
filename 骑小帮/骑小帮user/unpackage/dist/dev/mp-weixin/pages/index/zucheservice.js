"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_user = require("../../service/sys/user.js");
const service_sys_shop = require("../../service/sys/shop.js");
const config_config = require("../../config/config.js");
const _sfc_main = {
  __name: "zucheservice",
  setup(__props) {
    const ches = common_vendor.ref([]);
    common_vendor.ref();
    const shopNameMap = common_vendor.ref({});
    const shopLogoMap = common_vendor.ref({});
    const getShoplist = async () => {
      const res = await service_sys_user.shoplist({});
      common_vendor.index.__f__("log", "at pages/index/zucheservice.vue:42", res);
      if (res.data.code === "200") {
        ches.value = res.data.data;
        const shopIds = [...new Set(ches.value.map((item) => item.shopid))];
        await loadShopNames(shopIds);
      }
    };
    const loadShopNames = async (shopIds) => {
      for (const shopid of shopIds) {
        if (!shopNameMap.value[shopid]) {
          await getShopInfo(shopid);
        }
      }
    };
    const getShopInfo = async (shopid) => {
      try {
        const res = await service_sys_shop.shopInfo({
          shopid,
          longitude: "",
          //用户位置
          latitude: ""
        });
        if (res.data.code === "200") {
          shopNameMap.value[shopid] = res.data.data.shop_name;
          shopLogoMap.value[shopid] = res.data.data.logo_img;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/zucheservice.vue:72", "获取店铺信息失败", error);
      }
    };
    common_vendor.onMounted(() => {
      getShoplist();
    });
    const togoodsDetails = (id) => {
      common_vendor.index.navigateTo({
        url: `/pages/index/goodsdetails?letid=${id}`
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(ches.value, (item, index, i0) => {
          return common_vendor.e({
            a: item.img[0] || "",
            b: item.state
          }, item.state ? {} : {}, {
            c: common_vendor.t(item.name),
            d: common_vendor.t(item.price),
            e: shopLogoMap.value[item.shopid] || `${common_vendor.unref(config_config.baseimg)}/logo.png`,
            f: common_vendor.t(shopNameMap.value[item.shopid] || "加载中..."),
            g: index,
            h: common_vendor.o(($event) => togoodsDetails(item.id), index)
          });
        }),
        b: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-bf1c5011"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/zucheservice.js.map
