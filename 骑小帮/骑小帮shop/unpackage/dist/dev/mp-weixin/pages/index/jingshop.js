"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_shop = require("../../service/sys/shop.js");
const service_sys_product = require("../../service/sys/product.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const _sfc_main = {
  __name: "jingshop",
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
      }
    };
    const itemsPerRow = common_vendor.computed(() => {
      const minItemWidth = 90;
      return Math.max(4, Math.floor(screenWidth.value / minItemWidth));
    });
    common_vendor.computed(() => {
      return pinpaiLists.value.slice(0, 2 * itemsPerRow.value - 1);
    });
    const showAllBrands = () => {
      common_vendor.index.__f__("log", "at pages/index/jingshop.vue:95", "更多");
      common_vendor.index.navigateTo({
        url: "/pages/index/allpinpai"
      });
    };
    const showAllGoods = () => {
      common_vendor.index.navigateTo({
        url: "/pages/index/allgoods"
      });
    };
    const handleBrandClick = (brand) => {
      common_vendor.index.navigateTo({
        url: `/pages/index/singlepinpai?id=${brand.id}&from=jingshop`
      });
      common_vendor.index.__f__("log", "at pages/index/jingshop.vue:111", "选中品牌:", brand.id, brand.name);
    };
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
        common_vendor.index.__f__("error", "at pages/index/jingshop.vue:127", "Invalid input: timeStr must be a valid string");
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
        common_vendor.index.__f__("error", "at pages/index/jingshop.vue:172", "获取店铺信息失败", error);
      }
    };
    const goback = () => {
      common_vendor.index.switchTab({
        url: "/pages/index/index"
      });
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
        a: common_vendor.o(goback),
        b: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        c: `${common_vendor.unref(config_config.baseimg)}/search.png`,
        d: common_vendor.unref(whiteHeight) + common_vendor.unref(titleHeight) + "px",
        e: `${common_vendor.unref(config_config.baseimg)}/shop-bg.png`,
        f: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        g: common_vendor.o(showAllBrands),
        h: common_vendor.f(pinpaiLists.value.slice(0, 8), (item, index, i0) => {
          return {
            a: item.logo,
            b: item.name,
            c: common_vendor.t(item.name),
            d: index,
            e: common_vendor.o(($event) => handleBrandClick(item), index)
          };
        }),
        i: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        j: common_vendor.o(showAllGoods),
        k: common_vendor.f(sortedJobLists.value, (item, index, i0) => {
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
        l: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-7e13c59d"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/jingshop.js.map
