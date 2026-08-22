"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_user = require("../../../service/sys/user.js");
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
  __name: "index",
  setup(__props) {
    const fallbackBrandMap = {
      1: "雅迪",
      6: "爱玛",
      24: "小刀"
    };
    const typeMap = {
      1: "电动车",
      2: "摩托车"
    };
    const allChe = common_vendor.ref([]);
    const brandMap = common_vendor.ref({ ...fallbackBrandMap });
    const userInfo = common_vendor.ref(null);
    const loading = common_vendor.ref(true);
    const initialized = common_vendor.ref(false);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const getStoredUserInfo = () => {
      const stored = common_vendor.index.getStorageSync("userInfo");
      if (!stored)
        return null;
      if (typeof stored === "object")
        return stored;
      try {
        return JSON.parse(stored);
      } catch (error) {
        return null;
      }
    };
    const loadBrands = async () => {
      var _a;
      try {
        const res = await service_sys_shop.shopBrand({}, { hideLoad: true, hideErrorToast: true });
        const list = Array.isArray((_a = res.data) == null ? void 0 : _a.data) ? res.data.data : [];
        brandMap.value = list.reduce((map, item) => {
          if ((item == null ? void 0 : item.id) && (item == null ? void 0 : item.name))
            map[String(item.id)] = String(item.name).trim();
          return map;
        }, { ...fallbackBrandMap });
      } catch (error) {
        brandMap.value = { ...fallbackBrandMap };
      }
    };
    const CycleList = async () => {
      var _a, _b;
      userInfo.value = getStoredUserInfo();
      if (!((_a = userInfo.value) == null ? void 0 : _a.id)) {
        allChe.value = [];
        loading.value = false;
        return;
      }
      loading.value = true;
      try {
        const res = await service_sys_user.getCycleList({ uid: userInfo.value.id }, { hideLoad: true, hideErrorToast: true });
        allChe.value = Array.isArray((_b = res.data) == null ? void 0 : _b.data) ? res.data.data : [];
      } catch (error) {
        allChe.value = [];
        common_vendor.index.showToast({
          title: typeof (error == null ? void 0 : error.msg) === "string" ? error.msg : "车辆加载失败，请重试",
          icon: "none"
        });
      } finally {
        loading.value = false;
      }
    };
    const getTypeName = (type) => typeMap[Number(type)] || "其他车辆";
    const getBrandName = (brandId) => brandMap.value[String(brandId)] || "其他品牌";
    const getVehicleName = (item) => {
      const name = String((item == null ? void 0 : item.name) || "").trim();
      if (name)
        return name;
      return `${getBrandName(item == null ? void 0 : item.brandid)}${getTypeName(item == null ? void 0 : item.type)}`;
    };
    const toAddChe = () => {
      common_vendor.index.navigateTo({ url: "/pages/my/mycheku/addche" });
    };
    const editche = (item) => {
      if (!(item == null ? void 0 : item.id))
        return;
      common_vendor.index.navigateTo({
        url: `/pages/my/mycheku/addche?edit=true&cycleid=${item.id}`
      });
    };
    const goback = () => {
      common_vendor.index.switchTab({ url: "/pages/my/index" });
    };
    common_vendor.onMounted(async () => {
      await loadBrands();
      await CycleList();
      initialized.value = true;
    });
    common_vendor.onShow(() => {
      if (initialized.value)
        CycleList();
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
        d: common_vendor.p({
          size: "20",
          color: "#B87310",
          name: "plus"
        }),
        e: common_vendor.o(toAddChe),
        f: common_vendor.unref(titleHeight) + "px",
        g: loading.value
      }, loading.value ? {} : !allChe.value.length ? {
        i: common_vendor.p({
          size: "38",
          color: "#F3AC40",
          name: "car"
        }),
        j: common_vendor.o(toAddChe)
      } : {
        k: common_vendor.f(allChe.value, (item, k0, i0) => {
          return common_vendor.e({
            a: item.img
          }, item.img ? {
            b: common_vendor.unref(config_config.normalizeImageUrl)(item.img)
          } : {
            c: "f6d74b41-3-" + i0,
            d: common_vendor.p({
              size: "30",
              color: "#E2A03B",
              name: "car"
            })
          }, {
            e: common_vendor.t(getVehicleName(item)),
            f: common_vendor.t(getTypeName(item.type)),
            g: common_vendor.t(getBrandName(item.brandid)),
            h: item.number
          }, item.number ? {
            i: common_vendor.t(item.number)
          } : {}, {
            j: "f6d74b41-4-" + i0,
            k: item.id,
            l: common_vendor.o(($event) => editche(item), item.id)
          });
        }),
        l: common_vendor.p({
          size: "19",
          color: "#C5C7CC",
          name: "arrow-right"
        })
      }, {
        h: !allChe.value.length,
        m: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f6d74b41"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/mycheku/index.js.map
