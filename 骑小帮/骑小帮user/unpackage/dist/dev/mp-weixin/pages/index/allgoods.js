"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_shop = require("../../service/sys/shop.js");
const service_sys_product = require("../../service/sys/product.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
const _sfc_main = {
  __name: "allgoods",
  setup(__props) {
    const pinpaiLists = common_vendor.ref([]);
    const goodsLists = common_vendor.ref([]);
    const shopNameMap = common_vendor.ref({});
    const shopLogoMap = common_vendor.ref({});
    const { titleHeight, whiteHeight, screenWidth } = navbar_customNavBar.customNavBar();
    const shopbrands = async () => {
      const res = await service_sys_shop.shopBrand({});
      if (res.data.code === "200") {
        pinpaiLists.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/index/allgoods.vue:37", "品牌列表", pinpaiLists.value);
      }
    };
    const itemsPerRow = common_vendor.computed(() => {
      const minItemWidth = 90;
      return Math.max(4, Math.floor(screenWidth.value / minItemWidth));
    });
    common_vendor.computed(() => {
      return pinpaiLists.value.slice(0, 2 * itemsPerRow.value - 1);
    });
    const goodsList = async () => {
      const res = await service_sys_product.productList({});
      if (res.data.code === "200") {
        goodsLists.value = res.data.data;
        const shopIds = [...new Set(goodsLists.value.map((item) => item.shopid))];
        await loadShopNames(shopIds);
      }
    };
    const changeTime = (timeStr) => {
      if (!timeStr || typeof timeStr !== "string") {
        common_vendor.index.__f__("error", "at pages/index/allgoods.vue:83", "Invalid input: timeStr must be a valid string");
        return "";
      }
      return timeStr.replace(/-/g, "/").replace("T", " ").split(".")[0];
    };
    const sortedJobLists = common_vendor.computed(() => {
      return goodsLists.value.slice().sort((a, b) => {
        const timeA = a.updatetime ? changeTime(a.updatetime) : changeTime(a.addtime);
        const timeB = b.updatetime ? changeTime(b.updatetime) : changeTime(b.addtime);
        const dateA = new Date(timeA).getTime();
        const dateB = new Date(timeB).getTime();
        return dateB - dateA;
      });
    });
    const loadShopNames = async (shopIds) => {
      await Promise.all(
        shopIds.map(async (shopid) => {
          if (!shopNameMap.value[shopid]) {
            await getShopInfo(shopid);
          }
        })
      );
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
        common_vendor.index.__f__("error", "at pages/index/allgoods.vue:128", "获取店铺信息失败", error);
      }
    };
    const toGoodsDetails = (productid) => {
      common_vendor.index.navigateTo({
        url: `/pages/index/productdetails?productid=${productid}`
      });
    };
    common_vendor.onMounted(() => {
      shopbrands();
      goodsList();
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(sortedJobLists.value, (item, index, i0) => {
          return {
            a: item.face_imgs[0],
            b: common_vendor.t(item.name),
            c: common_vendor.t(item.price),
            d: shopLogoMap.value[item.shopid] || `${common_vendor.unref(config_config.baseimg)}/logo.png`,
            e: common_vendor.t(shopNameMap.value[item.shopid] || "加载中..."),
            f: index,
            g: common_vendor.o(($event) => toGoodsDetails(item.id), index)
          };
        }),
        b: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-dc5886a8"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/allgoods.js.map
