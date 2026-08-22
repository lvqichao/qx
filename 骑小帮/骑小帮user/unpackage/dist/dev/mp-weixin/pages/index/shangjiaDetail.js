"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_shop = require("../../service/sys/shop.js");
const service_sys_let = require("../../service/sys/let.js");
const service_sys_product = require("../../service/sys/product.js");
const service_sys_review = require("../../service/sys/review.js");
const service_sys_user = require("../../service/sys/user.js");
const utils_authGuard = require("../../utils/authGuard.js");
const defaultUserAvatar = "../../static/ni.png";
const _sfc_main = {
  __name: "shangjiaDetail",
  setup(__props) {
    const shopid = common_vendor.ref();
    const longitude = common_vendor.ref();
    const latitude = common_vendor.ref();
    const longitudeS = common_vendor.ref();
    const latitudeS = common_vendor.ref();
    const shangjiadetails = common_vendor.ref();
    const zulists = common_vendor.ref([]);
    const userInfo = common_vendor.ref(null);
    const canReview = common_vendor.ref(false);
    const orderid = common_vendor.ref();
    const reviewLists = common_vendor.ref([]);
    const reviewUserMap = common_vendor.ref({});
    const defaultShopLogo = `${config_config.baseimg}/logo.png`;
    const firstValue = (...values) => values.find((value) => value !== void 0 && value !== null && String(value).trim() !== "");
    const toList = (value) => {
      if (Array.isArray(value))
        return value;
      if (Array.isArray(value == null ? void 0 : value.list))
        return value.list;
      if (Array.isArray(value == null ? void 0 : value.data))
        return value.data;
      return [];
    };
    const normalizeTag = (value) => {
      if (Array.isArray(value))
        return value.filter(Boolean);
      if (typeof value !== "string")
        return [];
      try {
        const parsed = JSON.parse(value);
        if (Array.isArray(parsed))
          return parsed.filter(Boolean);
      } catch (error) {
      }
      return value.split(/[,，]/).map((item) => item.trim()).filter(Boolean);
    };
    const normalizeImageValue = (value) => {
      if (!value)
        return "";
      if (Array.isArray(value)) {
        for (const item of value) {
          const image = normalizeImageValue(item);
          if (image)
            return image;
        }
        return "";
      }
      if (typeof value === "object") {
        return normalizeImageValue(firstValue(
          value.url,
          value.image,
          value.image_url,
          value.img,
          value.pic,
          value.cover,
          value.small_img,
          value.avatar,
          value.head_img,
          value.logo_img
        ));
      }
      const text = String(value).trim();
      if (!text)
        return "";
      try {
        const parsed = JSON.parse(text);
        const parsedImage = normalizeImageValue(parsed);
        if (parsedImage)
          return parsedImage;
      } catch (error) {
      }
      const imageList = config_config.normalizeImageList(text);
      return imageList[0] || config_config.normalizeImageUrl(text);
    };
    const normalizeShopDetail = (detail = {}) => {
      const distance = Number(detail.distance);
      return {
        ...detail,
        tag: normalizeTag(detail.tag),
        logo_img: normalizeImageValue(firstValue(
          detail.logo_img,
          detail.logo,
          detail.avatar,
          detail.head_img,
          detail.image,
          detail.pic
        )) || defaultShopLogo,
        distanceText: Number.isFinite(distance) ? distance < 1 ? `${(distance * 1e3).toFixed(0)}m` : `${distance.toFixed(1)}km` : "未知"
      };
    };
    const formatPrice = (item = {}) => {
      const price = firstValue(item.price, item.rent_price, item.month_price, item.money, item.amount);
      if (price === void 0)
        return "价格面议";
      const priceText = String(price);
      if (priceText.includes("￥"))
        return priceText;
      const unit = firstValue(item.price_unit, item.unit);
      return `￥${priceText}${unit ? `/${unit}` : ""}`;
    };
    const normalizeOwnItem = (item = {}, type = "let") => {
      const state = firstValue(item.state, item.status, item.rent_state);
      const isProduct = type === "product";
      return {
        ...item,
        type,
        id: firstValue(item.id, item.letid, item.let_id, item.productid, item.product_id),
        name: firstValue(item.name, item.title, item.product_name, item.goods_name, "未命名"),
        cover: normalizeImageValue(firstValue(
          item.img,
          item.face_imgs,
          item.images,
          item.image,
          item.image_url,
          item.pic,
          item.cover,
          item.small_img
        )) || defaultShopLogo,
        priceText: formatPrice(item),
        badge: isProduct ? "" : "可出租",
        canRent: !isProduct && (state === void 0 || state === 0 || state === "0" || item.can_rent === 1 || item.can_rent === "1" || item.is_rent === 1 || item.is_rent === "1")
      };
    };
    const normalizeOwnListData = (data = {}) => {
      if (Array.isArray(data))
        return data.map((item) => normalizeOwnItem(item, "let"));
      const lets = toList(data.lets).map((item) => normalizeOwnItem(item, "let"));
      const products = toList(data.products).map((item) => normalizeOwnItem(item, "product"));
      return [...lets, ...products];
    };
    const getuser = async (uid) => {
      var _a;
      if (!uid)
        return null;
      if (reviewUserMap.value[uid])
        return reviewUserMap.value[uid];
      try {
        const res = await service_sys_user.getuserInfo({
          uid
        });
        if (String(res.data.code) === "200") {
          const user = {
            ...res.data.data,
            head_img: normalizeImageValue((_a = res.data.data) == null ? void 0 : _a.head_img) || defaultUserAvatar
          };
          reviewUserMap.value = {
            ...reviewUserMap.value,
            [uid]: user
          };
          return user;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/shangjiaDetail.vue:292", "获取评价用户信息失败", error);
      }
      return null;
    };
    const setReviewList = async (list) => {
      const result = await Promise.all(list.map(async (item) => {
        const isAnonymous = item.is_anonymous === true || item.is_anonymous === 1 || item.is_anonymous === "1";
        if (isAnonymous) {
          return {
            ...item,
            is_anonymous: true,
            userName: "匿名用户",
            userAvatar: defaultUserAvatar
          };
        }
        const user = await getuser(item.userid);
        return {
          ...item,
          is_anonymous: false,
          userName: firstValue(user == null ? void 0 : user.nickname, user == null ? void 0 : user.name, "用户"),
          userAvatar: (user == null ? void 0 : user.head_img) || defaultUserAvatar
        };
      }));
      reviewLists.value = result;
    };
    const getreviews = async () => {
      const res = await service_sys_review.reviewIndex({
        type: 1,
        masterid: shopid.value
      });
      if (String(res.data.code) === "200") {
        common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:325", "评论列表", res.data.data);
        await setReviewList(toList(res.data.data));
      }
    };
    const lookAllReview = () => {
      common_vendor.index.navigateTo({
        url: `/pages/index/allReview?masterid=${shopid.value}&who=shop`
      });
    };
    const getCurrentLocation = () => {
      common_vendor.index.getLocation({
        type: "gcj02",
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:338", res);
          latitude.value = res.latitude;
          longitude.value = res.longitude;
          common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:341", "当前位置的经度：", res.longitude);
          common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:342", "当前位置的纬度：", res.latitude);
          getshopinfo();
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/index/shangjiaDetail.vue:346", "获取位置失败：", err);
          getshopinfo();
        }
      });
    };
    const getshopinfo = async () => {
      if (!shopid.value)
        return;
      const res = await service_sys_shop.shopInfo({
        shopid: shopid.value,
        longitude: longitude.value || "",
        latitude: latitude.value || ""
      });
      if (String(res.data.code) === "200") {
        shangjiadetails.value = normalizeShopDetail(res.data.data || {});
        common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:360", "商家详情", shangjiadetails.value);
        getOwnOrder();
        longitudeS.value = parseFloat(shangjiadetails.value.longitude);
        latitudeS.value = parseFloat(shangjiadetails.value.latitude);
      }
    };
    const openNavigation = () => {
      if (!shangjiadetails.value)
        return;
      common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:368", "open");
      common_vendor.index.openLocation({
        latitude: latitudeS.value,
        longitude: longitudeS.value,
        name: shangjiadetails.value.shop_name,
        address: shangjiadetails.value.place,
        scale: 18
      });
    };
    const shopZuList = async () => {
      const res = await service_sys_let.ownList({
        shopid: shopid.value
      });
      if (String(res.data.code) === "200") {
        zulists.value = normalizeOwnListData(res.data.data);
        common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:383", "该商家的店内推荐", zulists.value);
      }
    };
    const tochedetail = (item) => {
      if (!(item == null ? void 0 : item.id))
        return;
      common_vendor.index.navigateTo({
        url: item.type === "product" ? `/pages/index/productdetails?productid=${item.id}` : `/pages/index/goodsdetails?letid=${item.id}`
      });
    };
    const getOwnOrder = async () => {
      var _a, _b;
      if (!((_a = userInfo.value) == null ? void 0 : _a.id) || !((_b = shangjiadetails.value) == null ? void 0 : _b.id))
        return;
      const res = await service_sys_product.ownOrder({
        uid: userInfo.value.id,
        identity: 1
      });
      if (String(res.data.code) === "200") {
        common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:399", res.data.data);
        canReview.value = toList(res.data.data).some((item) => {
          if (item.shopid === shangjiadetails.value.id) {
            orderid.value = item.id;
            return true;
          }
        });
        common_vendor.index.__f__("log", "at pages/index/shangjiaDetail.vue:406", canReview.value);
      }
    };
    const toreview = () => {
      common_vendor.index.navigateTo({
        url: `/pages/my/productOrder/review?oid=1&shopid=${shangjiadetails.value.id}&type=1`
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
    const goOrder = async () => {
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      common_vendor.index.navigateTo({
        url: `/pages/index/yuyueorder?shopid=${shopid.value}&longitudeUser=${longitude.value || ""}&latitudeUser=${latitude.value || ""}`
      });
    };
    const makePhone = async () => {
      var _a;
      if (!await utils_authGuard.ensureLogin())
        return;
      if (!((_a = shangjiadetails.value) == null ? void 0 : _a.contact_phone))
        return;
      common_vendor.index.makePhoneCall({
        phoneNumber: shangjiadetails.value.contact_phone
      });
    };
    common_vendor.onLoad((options) => {
      shopid.value = options.shopid;
      shopZuList();
      getreviews();
    });
    common_vendor.onMounted(async () => {
      getCurrentLocation();
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          getOwnOrder();
        } else {
          common_vendor.index.__f__("warn", "at pages/index/shangjiaDetail.vue:461", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/shangjiaDetail.vue:464", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i;
      return common_vendor.e({
        a: ((_a = shangjiadetails.value) == null ? void 0 : _a.logo_img) || defaultShopLogo,
        b: common_vendor.t((_b = shangjiadetails.value) == null ? void 0 : _b.shop_name),
        c: `${common_vendor.unref(config_config.baseimg)}/xing.png`,
        d: common_vendor.t(reviewLists.value.length ? `${reviewLists.value.length}条评价` : "暂无评价"),
        e: common_vendor.f((_c = shangjiadetails.value) == null ? void 0 : _c.tag, (serviceItem, sIndex, i0) => {
          return {
            a: common_vendor.t(serviceItem),
            b: sIndex
          };
        }),
        f: common_vendor.t((_d = shangjiadetails.value) == null ? void 0 : _d.service_time),
        g: common_vendor.o(goOrder),
        h: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        i: common_vendor.t((_e = shangjiadetails.value) == null ? void 0 : _e.city),
        j: common_vendor.t((_f = shangjiadetails.value) == null ? void 0 : _f.place),
        k: common_vendor.t(((_g = shangjiadetails.value) == null ? void 0 : _g.distanceText) || "未知"),
        l: `${common_vendor.unref(config_config.baseimg)}/nav.png`,
        m: common_vendor.o(openNavigation),
        n: `${common_vendor.unref(config_config.baseimg)}/phone.png`,
        o: common_vendor.o(makePhone),
        p: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        q: common_vendor.f(zulists.value, (item, index, i0) => {
          return common_vendor.e({
            a: item.cover || defaultShopLogo,
            b: item.badge
          }, item.badge ? {
            c: common_vendor.t(item.badge)
          } : {}, {
            d: common_vendor.t(item.name),
            e: common_vendor.t(item.priceText),
            f: `${item.type}-${item.id || index}`,
            g: common_vendor.o(($event) => tochedetail(item), `${item.type}-${item.id || index}`)
          });
        }),
        r: ((_h = shangjiadetails.value) == null ? void 0 : _h.logo_img) || defaultShopLogo,
        s: common_vendor.t(((_i = shangjiadetails.value) == null ? void 0 : _i.shop_name) || "骑小帮"),
        t: common_vendor.t(reviewLists.value.length),
        v: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        w: common_vendor.f(reviewLists.value.slice(0, 3), (item, index, i0) => {
          return {
            a: common_vendor.t(item == null ? void 0 : item.updatetime.split(" ")[0]),
            b: item.userAvatar || defaultUserAvatar,
            c: common_vendor.t(item.userName || "用户"),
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
        x: `${common_vendor.unref(config_config.baseimg)}/xing.png`,
        y: reviewLists.value.length > 0
      }, reviewLists.value.length > 0 ? {
        z: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        A: common_vendor.o(lookAllReview)
      } : {}, {
        B: canReview.value
      }, canReview.value ? {
        C: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        D: common_vendor.o(toreview)
      } : {}, {
        E: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-4346661e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/shangjiaDetail.js.map
