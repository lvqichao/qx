"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_shop = require("../../service/sys/shop.js");
const service_sys_let = require("../../service/sys/let.js");
const service_sys_review = require("../../service/sys/review.js");
const service_sys_user = require("../../service/sys/user.js");
const _sfc_main = {
  __name: "shangjiaDetail",
  setup(__props) {
    const shopid = common_vendor.ref();
    const hasLoadedShopGoods = common_vendor.ref(false);
    const longitude = common_vendor.ref();
    const latitude = common_vendor.ref();
    const longitudeS = common_vendor.ref();
    const latitudeS = common_vendor.ref();
    const shangjiadetails = common_vendor.ref();
    const productLists = common_vendor.ref([]);
    const letLists = common_vendor.ref([]);
    const reviewLists = common_vendor.ref([]);
    const reviewuser = common_vendor.ref();
    const getreviews = async () => {
      const res = await service_sys_review.reviewIndex({
        type: 1,
        masterid: shopid.value
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:164", "评论列表", res.data.data);
        reviewLists.value = res.data.data;
      }
    };
    const lookAllReview = () => {
      common_vendor.index.navigateTo({
        url: `/pages/index/allReview?masterid=${shopid.value}&who=shop`
      });
    };
    const getuser = async (uid) => {
      const res = await service_sys_user.getuserInfo({
        uid
      });
      if (res.data.code == 200) {
        reviewuser.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:180", "reviewuser", reviewuser.value);
      }
    };
    const getCurrentLocation = () => {
      common_vendor.index.getLocation({
        type: "gcj02",
        // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:188", res);
          latitude.value = res.latitude;
          longitude.value = res.longitude;
          common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:191", "当前位置的经度：", res.longitude);
          common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:192", "当前位置的纬度：", res.latitude);
          getshopinfo();
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/index/shangjiaDetail.vue:196", "获取位置失败：", err);
        }
      });
    };
    const getshopinfo = async () => {
      const res = await service_sys_shop.shopInfo({
        shopid: shopid.value,
        longitude: longitude.value,
        latitude: latitude.value
      });
      if (res.data.code == "200") {
        shangjiadetails.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:209", "商家详情", shangjiadetails.value);
        longitudeS.value = parseFloat(shangjiadetails.value.longitude);
        latitudeS.value = parseFloat(shangjiadetails.value.latitude);
      }
    };
    const openNavigation = () => {
      common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:215", "open");
      common_vendor.index.openLocation({
        latitude: latitudeS.value,
        longitude: longitudeS.value,
        name: shangjiadetails.value.shop_name,
        address: shangjiadetails.value.place,
        scale: 18
        // 缩放比例
      });
    };
    const shopLetList = async () => {
      if (!shopid.value)
        return;
      const res = await service_sys_let.ownList({
        shopid: shopid.value
      });
      if (res.data.code == "200") {
        const data = res.data.data || {};
        const lets = Array.isArray(data.lets) ? data.lets : [];
        const products = Array.isArray(data.products) ? data.products : [];
        letLists.value = lets.filter((item) => item.state == 0);
        productLists.value = products.filter((item) => item.sale == 1);
        common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:236", "该商家的租车列表", letLists.value);
        common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:237", "该商家的商品列表", productLists.value);
      }
    };
    const loadShopGoods = () => {
      if (!shopid.value)
        return;
      hasLoadedShopGoods.value = true;
      shopLetList();
    };
    const getProductImage = (item) => {
      if (Array.isArray(item.face_imgs))
        return item.face_imgs[0] || "";
      return item.face_imgs || item.small_img || item.img || "";
    };
    const getLetImage = (item) => {
      if (Array.isArray(item.img))
        return item.img[0] || "";
      return item.img || "";
    };
    const toProductDetail = (id) => {
      common_vendor.index.navigateTo({
        url: `/pages/index/productdetails?productid=${id}`
      });
    };
    const toLetDetail = (id) => {
      common_vendor.index.navigateTo({
        url: `/pages/index/goodsdetails?letid=${id}`
      });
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
    const makePhone = () => {
      common_vendor.index.makePhoneCall({
        phoneNumber: shangjiadetails.value.contact_phone
      });
    };
    common_vendor.onLoad((options) => {
      shopid.value = options.shopid;
      loadShopGoods();
      getreviews();
    });
    common_vendor.onShow(() => {
      if (shopid.value && !hasLoadedShopGoods.value) {
        loadShopGoods();
      }
    });
    common_vendor.onMounted(() => {
      getCurrentLocation();
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
      return common_vendor.e({
        a: (_a = shangjiadetails.value) == null ? void 0 : _a.logo_img,
        b: common_vendor.t((_b = shangjiadetails.value) == null ? void 0 : _b.shop_name),
        c: `${common_vendor.unref(config_config.baseimg)}/xing.png`,
        d: common_vendor.t(reviewLists.value.length),
        e: common_vendor.f((_c = shangjiadetails.value) == null ? void 0 : _c.tag, (serviceItem, sIndex, i0) => {
          return {
            a: common_vendor.t(serviceItem),
            b: sIndex
          };
        }),
        f: common_vendor.t((_d = shangjiadetails.value) == null ? void 0 : _d.service_time),
        g: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        h: common_vendor.t((_e = shangjiadetails.value) == null ? void 0 : _e.city),
        i: common_vendor.t((_f = shangjiadetails.value) == null ? void 0 : _f.place),
        j: common_vendor.t(((_g = shangjiadetails.value) == null ? void 0 : _g.distance) < 1 ? (((_h = shangjiadetails.value) == null ? void 0 : _h.distance) * 1e3).toFixed(0) + "m" : ((_i = shangjiadetails.value) == null ? void 0 : _i.distance.toFixed(1)) + "km"),
        k: `${common_vendor.unref(config_config.baseimg)}/nav.png`,
        l: common_vendor.o(openNavigation),
        m: `${common_vendor.unref(config_config.baseimg)}/phone.png`,
        n: common_vendor.o(makePhone),
        o: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        p: common_vendor.f(productLists.value, (item, index, i0) => {
          return {
            a: getProductImage(item),
            b: common_vendor.t(item.name),
            c: common_vendor.t(item.price),
            d: `product-${item.id || index}`,
            e: common_vendor.o(($event) => toProductDetail(item.id), `product-${item.id || index}`)
          };
        }),
        q: (_j = shangjiadetails.value) == null ? void 0 : _j.logo_img,
        r: common_vendor.t((_k = shangjiadetails.value) == null ? void 0 : _k.shop_name),
        s: common_vendor.f(letLists.value, (item, index, i0) => {
          return {
            a: getLetImage(item),
            b: common_vendor.t(item.name),
            c: common_vendor.t(item.price),
            d: `let-${item.id || index}`,
            e: common_vendor.o(($event) => toLetDetail(item.id), `let-${item.id || index}`)
          };
        }),
        t: (_l = shangjiadetails.value) == null ? void 0 : _l.logo_img,
        v: common_vendor.t((_m = shangjiadetails.value) == null ? void 0 : _m.shop_name),
        w: common_vendor.t(reviewLists.value.length),
        x: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        y: common_vendor.f(reviewLists.value.slice(0, 3), (item, index, i0) => {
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
        z: `${common_vendor.unref(config_config.baseimg)}/xing.png`,
        A: reviewLists.value.length > 0
      }, reviewLists.value.length > 0 ? {
        B: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        C: common_vendor.o(lookAllReview)
      } : {}, {
        D: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-4346661e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/shangjiaDetail.js.map
