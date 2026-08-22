"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_product = require("../../../service/sys/product.js");
const service_sys_shop = require("../../../service/sys/shop.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
const utils_auth = require("../../../utils/auth.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _easycom_up_modal2 = common_vendor.resolveComponent("up-modal");
  (_easycom_up_icon2 + _easycom_up_modal2)();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_up_modal = () => "../../../uni_modules/uview-plus/components/u-modal/u-modal.js";
if (!Math) {
  (_easycom_up_icon + _easycom_up_modal)();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const userInfo = common_vendor.ref(null);
    const Ownlists = common_vendor.ref([]);
    const brands = common_vendor.ref([]);
    const showCanot = common_vendor.ref(false);
    const loading = common_vendor.ref(true);
    const loadError = common_vendor.ref("");
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const parseUserInfo = () => {
      const userInfoData = common_vendor.index.getStorageSync("userInfo");
      if (!userInfoData)
        return null;
      if (typeof userInfoData === "object")
        return userInfoData;
      try {
        return JSON.parse(userInfoData);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myshop/index.vue:87", "商家信息解析失败", error);
        return null;
      }
    };
    const normalizeImages = (images) => {
      if (Array.isArray(images))
        return images.filter(Boolean);
      if (typeof images !== "string" || !images.trim())
        return [];
      try {
        const parsed = JSON.parse(images);
        return Array.isArray(parsed) ? parsed.filter(Boolean) : [images];
      } catch (error) {
        return images.split(",").map((item) => item.trim()).filter(Boolean);
      }
    };
    const normalizeProducts = (data) => {
      const source = Array.isArray(data) ? data : Array.isArray(data == null ? void 0 : data.products) ? data.products : Array.isArray(data == null ? void 0 : data.list) ? data.list : Array.isArray(data == null ? void 0 : data.rows) ? data.rows : Array.isArray(data == null ? void 0 : data.data) ? data.data : [];
      return source.map((item) => ({
        ...item,
        id: (item == null ? void 0 : item.id) ?? (item == null ? void 0 : item.productid),
        shopid: (item == null ? void 0 : item.shopid) ?? (item == null ? void 0 : item.shop_id),
        face_imgs: normalizeImages((item == null ? void 0 : item.face_imgs) ?? (item == null ? void 0 : item.imgs) ?? (item == null ? void 0 : item.img))
      }));
    };
    const getProductTimestamp = (item) => {
      const source = (item == null ? void 0 : item.updatetime) || (item == null ? void 0 : item.addtime);
      if (source) {
        const timestamp = new Date(String(source).replace(/-/g, "/").replace("T", " ").split(".")[0]).getTime();
        if (Number.isFinite(timestamp))
          return timestamp;
      }
      return Number((item == null ? void 0 : item.id) || 0);
    };
    const sortedProducts = common_vendor.computed(() => {
      return Ownlists.value.slice().sort((a, b) => getProductTimestamp(b) - getProductTimestamp(a));
    });
    const getPublishedProducts = async () => {
      var _a;
      const res = await service_sys_product.productList({}, {
        hideLoad: true,
        hideErrorToast: true
      });
      return normalizeProducts((_a = res.data) == null ? void 0 : _a.data).filter((item) => String(item.shopid) === String(userInfo.value.id));
    };
    const getproductOwnlist = async () => {
      var _a, _b;
      if (!((_a = userInfo.value) == null ? void 0 : _a.id)) {
        Ownlists.value = [];
        loading.value = false;
        loadError.value = "未获取到商家信息，请重新登录后再试";
        return;
      }
      loading.value = true;
      loadError.value = "";
      try {
        const res = await service_sys_product.productOwnlist({
          shopid: userInfo.value.id
        }, {
          hideLoad: true,
          hideErrorToast: true
        });
        const ownProducts = normalizeProducts((_b = res.data) == null ? void 0 : _b.data);
        Ownlists.value = ownProducts.length ? ownProducts : await getPublishedProducts();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myshop/index.vue:163", "商家商品列表加载失败，尝试从公开列表恢复", error);
        try {
          Ownlists.value = await getPublishedProducts();
          loadError.value = "";
        } catch (fallbackError) {
          common_vendor.index.__f__("error", "at pages/my/myshop/index.vue:168", "商品列表加载失败", fallbackError);
          Ownlists.value = [];
          loadError.value = (error == null ? void 0 : error.msg) || (error == null ? void 0 : error.message) || (fallbackError == null ? void 0 : fallbackError.msg) || (fallbackError == null ? void 0 : fallbackError.message) || "请检查网络后重试";
        }
      } finally {
        loading.value = false;
      }
    };
    const getbrands = async () => {
      var _a;
      if (brands.value.length)
        return;
      try {
        const res = await service_sys_shop.shopBrand({}, {
          hideLoad: true,
          hideErrorToast: true
        });
        brands.value = Array.isArray((_a = res.data) == null ? void 0 : _a.data) ? res.data.data : [];
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myshop/index.vue:186", "品牌列表加载失败", error);
      }
    };
    const getBrandName = (brandid) => {
      const brand = brands.value.find((item) => String(item.id) === String(brandid));
      return brand ? `品牌：${brand.name}` : "品牌：未设置";
    };
    const getProductCover = (item) => {
      var _a;
      return ((_a = item == null ? void 0 : item.face_imgs) == null ? void 0 : _a[0]) || `${config_config.baseimg}/logo.png`;
    };
    const getProductPrice = (item) => {
      if ((item == null ? void 0 : item.price) !== void 0 && (item == null ? void 0 : item.price) !== null && (item == null ? void 0 : item.price) !== "")
        return item.price;
      const skuList = Array.isArray(item == null ? void 0 : item.sku) ? item.sku : [];
      const prices = skuList.map((skuItem) => Number(skuItem.price)).filter((price) => Number.isFinite(price));
      return prices.length ? Math.min(...prices) : "--";
    };
    const isOnSale = (item) => {
      if ((item == null ? void 0 : item.sale) === void 0 || (item == null ? void 0 : item.sale) === null || (item == null ? void 0 : item.sale) === "")
        return true;
      return String(item.sale) === "1";
    };
    const timeDifference = (timeStr) => {
      if (!timeStr)
        return "";
      const pastTime = new Date(String(timeStr).replace(/-/g, "/").replace("T", " ").split(".")[0]);
      const timeDifferenceMs = Date.now() - pastTime.getTime();
      if (!Number.isFinite(timeDifferenceMs) || timeDifferenceMs < 0)
        return "";
      const days = Math.floor(timeDifferenceMs / 864e5);
      const hours = Math.floor(timeDifferenceMs % 864e5 / 36e5);
      const minutes = Math.floor(timeDifferenceMs % 36e5 / 6e4);
      if (days > 0)
        return `${days}天前`;
      if (hours > 0)
        return `${hours}小时前`;
      if (minutes > 0)
        return `${minutes}分钟前`;
      return "刚刚";
    };
    const getProductTimeText = (item) => {
      const time = (item == null ? void 0 : item.updatetime) || (item == null ? void 0 : item.addtime);
      if (!time)
        return "";
      return `${(item == null ? void 0 : item.updatetime) ? "更新于" : "发布于"}${timeDifference(time)}`;
    };
    const toAddCoupon = () => {
      common_vendor.index.navigateTo({ url: "/pages/my/myshop/addcoupon" });
    };
    const toRedPacket = () => {
      common_vendor.index.navigateTo({ url: "/pages/my/myshop/redpacket" });
    };
    const goback = () => {
      common_vendor.index.switchTab({ url: "/pages/my/index" });
    };
    const confirm = () => {
      showCanot.value = false;
    };
    const close = () => {
      showCanot.value = false;
    };
    const toAddproduct = () => {
      var _a;
      if (String((_a = userInfo.value) == null ? void 0 : _a.can_product) === "0") {
        showCanot.value = true;
        return;
      }
      common_vendor.index.navigateTo({ url: "/pages/my/myshop/addproduct" });
    };
    const editProduct = (item) => {
      if (!(item == null ? void 0 : item.id)) {
        common_vendor.index.showToast({ title: "商品信息异常，请刷新后重试", icon: "none" });
        return;
      }
      common_vendor.index.navigateTo({
        url: `/pages/my/myshop/addproduct?edit=true&productid=${item.id}`
      });
    };
    common_vendor.onShow(async () => {
      if (!await utils_auth.requireLogin())
        return;
      userInfo.value = parseUserInfo();
      getbrands();
      getproductOwnlist();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: common_vendor.unref(titleHeight) + "px",
        e: `${common_vendor.unref(config_config.baseimg)}/add.png`,
        f: common_vendor.o(toAddproduct),
        g: common_vendor.unref(whiteHeight) + common_vendor.unref(titleHeight) + "px",
        h: loading.value
      }, loading.value ? {} : loadError.value ? {
        j: common_vendor.t(loadError.value),
        k: common_vendor.o(getproductOwnlist)
      } : !sortedProducts.value.length ? {} : {
        m: common_vendor.f(sortedProducts.value, (item, k0, i0) => {
          return {
            a: getProductCover(item),
            b: common_vendor.t(item.name || "未命名商品"),
            c: common_vendor.t(isOnSale(item) ? "在售" : "已下架"),
            d: !isOnSale(item) ? 1 : "",
            e: common_vendor.t(getBrandName(item.brandid)),
            f: common_vendor.t(getProductPrice(item)),
            g: common_vendor.t(item.des || "暂无商品描述"),
            h: common_vendor.t(getProductTimeText(item)),
            i: item.id,
            j: common_vendor.o(($event) => editProduct(item), item.id)
          };
        })
      }, {
        i: loadError.value,
        l: !sortedProducts.value.length,
        n: common_vendor.o(toAddCoupon),
        o: common_vendor.o(toRedPacket),
        p: common_vendor.o(confirm),
        q: common_vendor.o(close),
        r: common_vendor.p({
          show: showCanot.value,
          content: "暂不能发布商品",
          closeOnClickOverlay: true,
          contentTextAlign: "center",
          confirmColor: "#F3AC40",
          width: "500rpx"
        }),
        s: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-5e902117"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/myshop/index.js.map
