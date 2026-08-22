"use strict";
const common_vendor = require("../../../common/vendor.js");
const service_sys_let = require("../../../service/sys/let.js");
const config_config = require("../../../config/config.js");
const service_sys_shop = require("../../../service/sys/shop.js");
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
    const userInfo = common_vendor.ref(null);
    const shopinfo = common_vendor.ref(null);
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
        common_vendor.index.__f__("error", "at pages/my/publish/zupublish.vue:70", "商家信息解析失败", error);
        return null;
      }
    };
    const normalizeImages = (images) => {
      if (Array.isArray(images))
        return images.filter(Boolean);
      if (!images)
        return [];
      if (typeof images !== "string")
        return [];
      const value = images.trim();
      if (!value)
        return [];
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed.filter(Boolean) : [value];
      } catch (error) {
        return value.split(",").map((item) => item.trim()).filter(Boolean);
      }
    };
    const normalizeList = (data) => {
      const source = Array.isArray(data) ? data : Array.isArray(data == null ? void 0 : data.list) ? data.list : Array.isArray(data == null ? void 0 : data.rows) ? data.rows : Array.isArray(data == null ? void 0 : data.data) ? data.data : [];
      return source.map((item) => ({
        ...item,
        id: (item == null ? void 0 : item.id) ?? (item == null ? void 0 : item.letid),
        shopid: (item == null ? void 0 : item.shopid) ?? (item == null ? void 0 : item.shop_id),
        img: normalizeImages((item == null ? void 0 : item.img) ?? (item == null ? void 0 : item.imgs))
      })).sort((a, b) => Number(b.id || 0) - Number(a.id || 0));
    };
    const getCover = (item) => {
      var _a;
      return ((_a = item == null ? void 0 : item.img) == null ? void 0 : _a[0]) || `${config_config.baseimg}/logo.png`;
    };
    const isAvailable = (item) => {
      if ((item == null ? void 0 : item.state) === void 0 || (item == null ? void 0 : item.state) === null || (item == null ? void 0 : item.state) === "")
        return true;
      return ["1", "true"].includes(String(item.state).toLowerCase());
    };
    const getPublishedVehicles = async () => {
      var _a;
      const res = await service_sys_let.shoplist({}, {
        hideLoad: true,
        hideErrorToast: true
      });
      return normalizeList((_a = res.data) == null ? void 0 : _a.data).filter((item) => String(item.shopid) === String(userInfo.value.id));
    };
    const getOwnLists = async () => {
      var _a, _b;
      if (!((_a = userInfo.value) == null ? void 0 : _a.id)) {
        ches.value = [];
        loading.value = false;
        loadError.value = "未获取到商家信息，请重新登录后再试";
        return;
      }
      loading.value = true;
      loadError.value = "";
      try {
        const res = await service_sys_let.ownList({
          shopid: userInfo.value.id
        }, {
          hideLoad: true,
          hideErrorToast: true
        });
        const ownVehicles = normalizeList((_b = res.data) == null ? void 0 : _b.data);
        ches.value = ownVehicles.length ? ownVehicles : await getPublishedVehicles();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/publish/zupublish.vue:142", "租车专属列表加载失败，尝试从公开列表恢复", error);
        try {
          ches.value = await getPublishedVehicles();
          loadError.value = "";
        } catch (fallbackError) {
          common_vendor.index.__f__("error", "at pages/my/publish/zupublish.vue:147", "租车信息加载失败", fallbackError);
          ches.value = [];
          loadError.value = (error == null ? void 0 : error.msg) || (error == null ? void 0 : error.message) || (fallbackError == null ? void 0 : fallbackError.msg) || (fallbackError == null ? void 0 : fallbackError.message) || "请检查网络后重试";
        }
      } finally {
        loading.value = false;
      }
    };
    const shopInformation = async () => {
      var _a, _b;
      if (!((_a = userInfo.value) == null ? void 0 : _a.id) || shopinfo.value)
        return;
      try {
        const res = await service_sys_shop.shopInfo({
          shopid: userInfo.value.id,
          longitude: "",
          latitude: ""
        }, {
          hideLoad: true,
          hideErrorToast: true
        });
        shopinfo.value = ((_b = res.data) == null ? void 0 : _b.data) || null;
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/publish/zupublish.vue:169", "商家详情加载失败", error);
      }
    };
    const toCreatChe = () => {
      common_vendor.index.navigateTo({
        url: "/pages/my/publish/addchelist"
      });
    };
    const editche = (item) => {
      if (!(item == null ? void 0 : item.id)) {
        common_vendor.index.showToast({
          title: "车辆信息异常，请刷新后重试",
          icon: "none"
        });
        return;
      }
      common_vendor.index.navigateTo({
        url: `/pages/my/publish/addchelist?edit=true&letid=${item.id}`
      });
    };
    const goback = () => {
      common_vendor.index.redirectTo({
        url: "/pages/my/publish/index"
      });
    };
    common_vendor.onShow(() => {
      userInfo.value = parseUserInfo();
      getOwnLists();
      shopInformation();
    });
    return (_ctx, _cache) => {
      var _a;
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: common_vendor.unref(titleHeight) + "px",
        e: loading.value
      }, loading.value ? {} : loadError.value ? {
        g: common_vendor.t(loadError.value),
        h: common_vendor.o(getOwnLists)
      } : !ches.value.length ? {} : {
        j: common_vendor.f(ches.value, (item, index, i0) => {
          return {
            a: getCover(item),
            b: common_vendor.t(isAvailable(item) ? "可出租" : "暂不可租"),
            c: !isAvailable(item) ? 1 : "",
            d: common_vendor.t(item.name || "未命名车辆"),
            e: common_vendor.t(item.price || "--"),
            f: common_vendor.t(item.des || "暂无车辆描述"),
            g: item.id || index,
            h: common_vendor.o(($event) => editche(item), item.id || index)
          };
        }),
        k: ((_a = shopinfo.value) == null ? void 0 : _a.logo_img) || `${common_vendor.unref(config_config.baseimg)}/logo.png`
      }, {
        f: loadError.value,
        i: !ches.value.length,
        l: common_vendor.o(toCreatChe),
        m: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-ff5b98ad"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/publish/zupublish.js.map
