"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_let = require("../../service/sys/let.js");
const service_sys_shop = require("../../service/sys/shop.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
const utils_authGuard = require("../../utils/authGuard.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _easycom_up_popup2 = common_vendor.resolveComponent("up-popup");
  (_easycom_up_icon2 + _easycom_up_popup2)();
}
const _easycom_up_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_up_popup = () => "../../uni_modules/uview-plus/components/u-popup/u-popup.js";
if (!Math) {
  (_easycom_up_icon + _easycom_up_popup)();
}
const _sfc_main = {
  __name: "goodsdetails",
  setup(__props) {
    const goodsDetails = common_vendor.ref(null);
    const swiperImgs = common_vendor.ref([]);
    const swiperItems = common_vendor.ref([]);
    const currentSwiperIndex = common_vendor.ref(0);
    const show = common_vendor.ref(false);
    const letid = common_vendor.ref();
    const shopid = common_vendor.ref();
    const shopDetails = common_vendor.ref([]);
    common_vendor.ref(0);
    common_vendor.ref();
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const shopinfos = async () => {
      const res = await service_sys_shop.shopInfo({
        shopid: shopid.value,
        longitude: "",
        //用户位置
        latitude: ""
      });
      if (res.data.code == "200") {
        shopDetails.value = res.data.data;
      }
    };
    const cheDetails = async () => {
      const res = await service_sys_let.showChe({
        letid: letid.value
      });
      if (res.data.code == "200") {
        goodsDetails.value = res.data.data;
        shopid.value = goodsDetails.value.shopid;
        shopinfos();
        swiperImgs.value = goodsDetails.value.img;
        swiperItems.value = Array(swiperImgs.value.length).fill(null);
      }
    };
    common_vendor.onLoad((options) => {
      if (options) {
        letid.value = options.letid;
      }
    });
    const makePhone = async () => {
      if (!await utils_authGuard.ensureLogin())
        return;
      common_vendor.index.__f__("log", "at pages/index/goodsdetails.vue:173", shopDetails.value.contact_phone);
      common_vendor.index.makePhoneCall({
        phoneNumber: shopDetails.value.contact_phone
      });
    };
    const openNavigation = () => {
      common_vendor.index.__f__("log", "at pages/index/goodsdetails.vue:179", "open");
      common_vendor.index.openLocation({
        latitude: parseFloat(shopDetails.value.latitude),
        longitude: parseFloat(shopDetails.value.longitude),
        name: shopDetails.value.shop_name,
        address: shopDetails.value.place,
        scale: 18
        // 缩放比例
      });
    };
    common_vendor.onMounted(() => {
      cheDetails();
    });
    const onSwiperChange = (e) => {
      currentSwiperIndex.value = e.detail.current;
    };
    const open = () => {
      show.value = true;
    };
    const close = () => {
      show.value = false;
    };
    const goback = () => {
      common_vendor.index.redirectTo({
        url: "/pages/index/zucheservice"
      });
    };
    const toTijiaoOrder = async () => {
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      common_vendor.index.navigateTo({
        // url: `/pages/index/tijiaoorder/tijiaoorder?data=${jsonString}&chooseguige=${color + ' ' + guige}`
        url: `/pages/index/tijiaoorder/tijiaoorder`
      });
    };
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
      return common_vendor.e({
        a: common_vendor.o(goback),
        b: common_vendor.p({
          size: "18",
          color: "#fff",
          name: "arrow-left"
        }),
        c: `${common_vendor.unref(whiteHeight)}px`,
        d: `${common_vendor.unref(titleHeight)}px`,
        e: common_vendor.f(swiperImgs.value, (item, index, i0) => {
          return {
            a: item,
            b: index
          };
        }),
        f: common_vendor.o(onSwiperChange),
        g: common_vendor.f(swiperItems.value, (item, index, i0) => {
          return {
            a: index,
            b: currentSwiperIndex.value === index ? 1 : ""
          };
        }),
        h: common_vendor.t((_a = goodsDetails.value) == null ? void 0 : _a.price),
        i: common_vendor.t((_b = goodsDetails.value) == null ? void 0 : _b.name),
        j: common_vendor.f(((_d = (_c = shopDetails.value) == null ? void 0 : _c.tag) == null ? void 0 : _d.slice(0, 8)) ?? [], (item, index, i0) => {
          return {
            a: common_vendor.t(item),
            b: index
          };
        }),
        k: (((_e = shopDetails.value) == null ? void 0 : _e.tag) ?? []).length >= 8
      }, (((_f = shopDetails.value) == null ? void 0 : _f.tag) ?? []).length >= 8 ? {} : {}, {
        l: (_g = shopDetails.value) == null ? void 0 : _g.logo_img,
        m: common_vendor.t((_h = shopDetails.value) == null ? void 0 : _h.shop_name),
        n: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        o: common_vendor.t((_i = shopDetails.value) == null ? void 0 : _i.city),
        p: common_vendor.t((_j = shopDetails.value) == null ? void 0 : _j.place),
        q: common_vendor.o(openNavigation),
        r: `${common_vendor.unref(config_config.baseimg)}/phone2.png`,
        s: common_vendor.o(makePhone),
        t: common_vendor.f((_k = goodsDetails.value) == null ? void 0 : _k.img, (item, index, i0) => {
          return {
            a: index,
            b: item
          };
        }),
        v: common_vendor.t((_l = goodsDetails.value) == null ? void 0 : _l.des),
        w: common_vendor.o(makePhone),
        x: (_m = goodsDetails.value) == null ? void 0 : _m.img[0],
        y: common_vendor.t((_n = goodsDetails.value) == null ? void 0 : _n.price),
        z: common_vendor.o(($event) => toTijiaoOrder()),
        A: common_vendor.o(close),
        B: common_vendor.o(open),
        C: common_vendor.p({
          show: show.value,
          round: 16,
          mode: "bottom",
          ["overlay-style"]: {
            background: "rgba(0, 0, 0, 0.5)"
          }
        }),
        D: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-9b779a34"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/goodsdetails.js.map
