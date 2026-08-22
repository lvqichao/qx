"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_shop = require("../../service/sys/shop.js");
const service_sys_product = require("../../service/sys/product.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
const service_sys_review = require("../../service/sys/review.js");
const service_sys_user = require("../../service/sys/user.js");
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
  __name: "productdetails",
  setup(__props) {
    common_vendor.ref("");
    const productid = common_vendor.ref();
    const productDetails = common_vendor.ref();
    const swiperImgs = common_vendor.ref([]);
    const swiperItems = common_vendor.ref([]);
    const currentSwiperIndex = common_vendor.ref(0);
    const shopDetails = common_vendor.ref();
    const allshopService = common_vendor.ref();
    const shopid = common_vendor.ref();
    const show = common_vendor.ref(false);
    const chooseGuige = common_vendor.ref(0);
    const userInfo = common_vendor.ref();
    const num = common_vendor.ref(1);
    const reviewLists = common_vendor.ref([]);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const getproductInfo = async () => {
      const res = await service_sys_product.productInfo({
        productid: productid.value
      });
      if (res.data.code === "200") {
        productDetails.value = res.data.data;
        shopid.value = productDetails.value.shopid;
        shopinfos();
        getreviews();
        swiperImgs.value = productDetails.value.face_imgs;
        swiperItems.value = Array(swiperImgs.value.length).fill(null);
      }
    };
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
    const getreviews = async () => {
      const res = await service_sys_review.reviewIndex({
        type: 2,
        masterid: productDetails.value.id
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/index/productdetails.vue:224", "评论列表", res.data.data);
        reviewLists.value = res.data.data;
      }
    };
    const getStarDescription = (xing) => {
      switch (xing) {
        case 1:
          return "一星";
        case 2:
          return "二星";
        case 3:
          return "三星";
        case 4:
          return "四星";
        case 5:
          return "五星";
        default:
          return "";
      }
    };
    const lookAllReview = () => {
      common_vendor.index.navigateTo({
        url: `/pages/index/allReview?masterid=${productDetails.value.id}&who=pro`
      });
    };
    const getuser = async (uid) => {
      const res = await service_sys_user.getuserInfo({
        uid
      });
      if (res.data.code == 200) {
        reviewuser.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/index/productdetails.vue:255", "reviewuser", reviewuser.value);
      }
    };
    const getshopService = async () => {
      const res = await service_sys_shop.shopService({});
      if (res.data.code == "200") {
        allshopService.value = res.data.data;
      }
    };
    const makePhone = async () => {
      if (!await utils_authGuard.ensureLogin())
        return;
      common_vendor.index.__f__("log", "at pages/index/productdetails.vue:269", shopDetails.value.contact_phone);
      common_vendor.index.makePhoneCall({
        phoneNumber: shopDetails.value.contact_phone
      });
    };
    const openNavigation = () => {
      common_vendor.index.openLocation({
        latitude: parseFloat(shopDetails.value.latitude),
        longitude: parseFloat(shopDetails.value.longitude),
        name: shopDetails.value.shop_name,
        address: shopDetails.value.place,
        scale: 18
        // 缩放比例
      });
    };
    const onSwiperChange = (e) => {
      currentSwiperIndex.value = e.detail.current;
    };
    const loogGuige = () => {
      show.value = true;
    };
    const open = () => {
      show.value = true;
    };
    const close = () => {
      show.value = false;
    };
    const chooseGuigeResult = (index) => {
      chooseGuige.value = index;
    };
    const addNum = () => {
      num.value += 1;
      if (num.value >= productDetails.value.sku[chooseGuige.value].count) {
        num.value = productDetails.value.sku[chooseGuige.value].count;
        common_vendor.index.showToast({
          title: "购买数量已上线",
          icon: "none"
        });
      }
    };
    const minusNum = () => {
      num.value -= 1;
      if (num.value <= 0) {
        num.value = 1;
      }
    };
    const toTijiaoOrder = async () => {
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      if (num.value <= 0 || chooseGuige.value < 0) {
        return;
      }
      const skuid = productDetails.value.sku[chooseGuige.value].id;
      common_vendor.index.navigateTo({
        url: `/pages/index/tijiaoorder/tijiaoorder?productid=${productid.value}&skuid=${skuid}&number=${num.value}&from=productdetails`
      });
    };
    const goback = () => {
      common_vendor.index.navigateBack();
    };
    common_vendor.onLoad((options) => {
      if (options.productid) {
        common_vendor.index.setStorageSync("productid", options.productid);
      }
      productid.value = common_vendor.index.getStorageSync("productid");
    });
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        userInfo.value = userInfoStr ? JSON.parse(userInfoStr) : null;
        getproductInfo();
        getshopService();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/productdetails.vue:354", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x;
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
        h: common_vendor.t((_a = productDetails.value) == null ? void 0 : _a.price),
        i: common_vendor.t((_b = productDetails.value) == null ? void 0 : _b.name),
        j: common_vendor.f(((_d = (_c = shopDetails.value) == null ? void 0 : _c.tag) == null ? void 0 : _d.slice(0, 8)) ?? [], (item, index, i0) => {
          return {
            a: common_vendor.t(item),
            b: index
          };
        }),
        k: (((_e = shopDetails.value) == null ? void 0 : _e.tag) ?? []).length >= 8
      }, (((_f = shopDetails.value) == null ? void 0 : _f.tag) ?? []).length >= 8 ? {} : {}, {
        l: common_vendor.o(loogGuige),
        m: (_g = shopDetails.value) == null ? void 0 : _g.logo_img,
        n: common_vendor.t((_h = shopDetails.value) == null ? void 0 : _h.shop_name),
        o: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        p: common_vendor.t((_i = shopDetails.value) == null ? void 0 : _i.city),
        q: common_vendor.t((_j = shopDetails.value) == null ? void 0 : _j.place),
        r: common_vendor.o(openNavigation),
        s: `${common_vendor.unref(config_config.baseimg)}/phone2.png`,
        t: common_vendor.o(makePhone),
        v: common_vendor.t(reviewLists.value.length),
        w: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        x: common_vendor.f(reviewLists.value.slice(0, 3), (item, index, i0) => {
          var _a2, _b2, _c2;
          return {
            a: common_vendor.t(item == null ? void 0 : item.updatetime.split(" ")[0]),
            b: item.is_anonymous || !((_a2 = getuser(item.userid)) == null ? void 0 : _a2.head_img) ? "../../static/ni.png" : `${_ctx.baseimage}${(_b2 = getuser(item.userid)) == null ? void 0 : _b2.head_img}`,
            c: common_vendor.t(item.is_anonymous ? "匿名用户" : (_c2 = getuser(item.userid)) == null ? void 0 : _c2.nickname),
            d: common_vendor.f(item.rate, (star, k1, i1) => {
              return {
                a: star
              };
            }),
            e: common_vendor.t(getStarDescription(item.rate)),
            f: common_vendor.t(item.content),
            g: index
          };
        }),
        y: `${common_vendor.unref(config_config.baseimg)}/xing.png`,
        z: reviewLists.value.length > 0
      }, reviewLists.value.length > 0 ? {
        A: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        B: common_vendor.o(lookAllReview)
      } : {}, {
        C: common_vendor.f((_k = productDetails.value) == null ? void 0 : _k.face_imgs, (item, index, i0) => {
          return {
            a: index,
            b: item
          };
        }),
        D: common_vendor.t((_l = productDetails.value) == null ? void 0 : _l.des),
        E: common_vendor.o(makePhone),
        F: ((_n = (_m = productDetails.value) == null ? void 0 : _m.sku[chooseGuige.value]) == null ? void 0 : _n.small_img) || ((_o = productDetails.value) == null ? void 0 : _o.face_imgs[0]),
        G: common_vendor.t((_p = productDetails.value) == null ? void 0 : _p.sku[chooseGuige.value].price),
        H: common_vendor.t((_r = (_q = productDetails.value) == null ? void 0 : _q.sku[chooseGuige.value]) == null ? void 0 : _r.name),
        I: common_vendor.t((_s = productDetails.value) == null ? void 0 : _s.name),
        J: common_vendor.p({
          name: "minus",
          color: num.value <= 1 ? "#ccc" : "#333",
          size: "20"
        }),
        K: num.value <= 1 ? 1 : "",
        L: common_vendor.o(minusNum),
        M: common_vendor.t(num.value),
        N: common_vendor.p({
          name: "plus",
          color: num.value >= (((_u = (_t = productDetails.value) == null ? void 0 : _t.sku[chooseGuige.value]) == null ? void 0 : _u.count) || Infinity) ? "#ccc" : "#333",
          size: "20"
        }),
        O: num.value >= (((_w = (_v = productDetails.value) == null ? void 0 : _v.sku[chooseGuige.value]) == null ? void 0 : _w.count) || Infinity) ? 1 : "",
        P: common_vendor.o(addNum),
        Q: common_vendor.f((_x = productDetails.value) == null ? void 0 : _x.sku, (item, indexs, i0) => {
          return {
            a: common_vendor.t(item.name),
            b: common_vendor.n(chooseGuige.value == indexs ? "active" : "tong-item"),
            c: indexs,
            d: common_vendor.o(($event) => chooseGuigeResult(indexs), indexs)
          };
        }),
        R: common_vendor.o(($event) => toTijiaoOrder()),
        S: common_vendor.o(close),
        T: common_vendor.o(open),
        U: common_vendor.p({
          show: show.value,
          round: 16,
          mode: "bottom",
          ["overlay-style"]: {
            background: "rgba(0, 0, 0, 0.5)"
          }
        }),
        V: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-8c69bdea"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/productdetails.js.map
