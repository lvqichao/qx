"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_product = require("../../../service/sys/product.js");
const service_sys_user = require("../../../service/sys/user.js");
const service_sys_shop = require("../../../service/sys/shop.js");
const service_sys_redpacket = require("../../../service/sys/redpacket.js");
const service_sys_pay = require("../../../service/sys/pay.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
const utils_authGuard = require("../../../utils/authGuard.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const discountSelectionKey = "selectedOrderDiscount";
const couponSelectionKey = "selectedOrderCouponId";
const _sfc_main = {
  __name: "tijiaoorder",
  setup(__props, { expose: __expose }) {
    const productDetails = common_vendor.ref();
    const productid = common_vendor.ref();
    const skuid = common_vendor.ref();
    const number = common_vendor.ref();
    const shopid = common_vendor.ref();
    const userInfo = common_vendor.ref();
    const shopInformation = common_vendor.ref();
    const shouhuotype = common_vendor.ref();
    const addressLists = common_vendor.ref([]);
    const defaultAddress = common_vendor.ref();
    const chooseid = common_vendor.ref();
    const smallimg = common_vendor.ref();
    const guige = common_vendor.ref();
    const price = common_vendor.ref();
    const couponlists = common_vendor.ref([]);
    const discountList = common_vendor.ref([]);
    const selectedDiscount = common_vendor.ref(null);
    common_vendor.ref();
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    common_vendor.ref([
      {
        name: "送货上门",
        disabled: false,
        type: 2
      },
      {
        name: "自取",
        disabled: false,
        type: 1
      }
    ]);
    const tomorecoupon = () => {
      if (discountList.value.length) {
        common_vendor.index.navigateTo({
          url: `/pages/index/coupon?shopid=${shopid.value}&productid=${productid.value}&price=${price.value * number.value}`
        });
      }
    };
    const selectedCouponId = common_vendor.ref(null);
    const handleCouponSelect = (couponid) => {
      common_vendor.index.__f__("log", "at pages/index/tijiaoorder/tijiaoorder.vue:178", "接收到的优惠券：", couponid);
      selectedCouponId.value = couponid;
    };
    __expose({ handleCouponSelect });
    const goback = () => {
      common_vendor.index.redirectTo({
        url: `/pages/index/productdetails?productid=${productid.value}`
      });
    };
    const getaddrlist = async () => {
      const res = await service_sys_user.addressList({
        uid: userInfo.value.id
      });
      if (res.data.code == "200") {
        addressLists.value = res.data.data;
        if (chooseid.value) {
          defaultAddress.value = addressLists.value.find((item) => item.id === chooseid.value);
        } else {
          defaultAddress.value = addressLists.value.find((item) => item.is_default === 1);
        }
      }
    };
    const getproductInfo = async () => {
      const res = await service_sys_product.productInfo({
        productid: productid.value
      });
      if (res.data.code === "200") {
        productDetails.value = res.data.data;
        shopid.value = productDetails.value.shopid;
        getShopInfo();
        getcouponlist();
      }
    };
    const getShopInfo = async () => {
      const res = await service_sys_shop.shopInfo({
        shopid: shopid.value,
        longitude: "",
        latitude: ""
      });
      if (res.data.code == "200") {
        shopInformation.value = res.data.data;
      }
    };
    const getcouponlist = async () => {
      const res = await service_sys_shop.couponlist({
        shopid: shopid.value,
        use_id: productid.value
      });
      if (res.data.code == "200") {
        couponlists.value = res.data.data;
      }
    };
    const addAddress = () => {
      common_vendor.index.navigateTo({
        url: `/pages/my/address/index?from=order`
      });
    };
    const chooseotherAddr = () => {
      common_vendor.index.navigateTo({
        url: `/pages/my/address/index?from=order`
      });
    };
    const createOrderRequest = async (sendtype, address = "") => {
      var _a;
      const useCoupon = selectedDiscount.value && selectedDiscount.value.source !== "platform";
      return await service_sys_product.createOrder({
        userid: userInfo.value.id,
        shopid: shopid.value,
        productid: productid.value,
        skuid: skuid.value,
        oneprice: (_a = productDetails.value.sku.find((item) => item.id === skuid.value)) == null ? void 0 : _a.price,
        number: number.value,
        couponid: useCoupon ? selectedDiscount.value.couponid : null,
        sendtype,
        address
      });
    };
    const openNavigation = () => {
      common_vendor.index.__f__("log", "at pages/index/tijiaoorder/tijiaoorder.vue:271", "open");
      common_vendor.index.openLocation({
        latitude: parseFloat(shopInformation.value.latitude),
        longitude: parseFloat(shopInformation.value.longitude),
        name: shopInformation.value.shop_name,
        address: shopInformation.value.place,
        scale: 18
        // 缩放比例
      });
    };
    const makePhone = async () => {
      if (!await utils_authGuard.ensureLogin())
        return;
      common_vendor.index.makePhoneCall({
        phoneNumber: shopInformation.value.contact_phone
      });
    };
    const loadDiscounts = async () => {
      var _a, _b, _c;
      if (!((_a = userInfo.value) == null ? void 0 : _a.id) || !shopid.value || !productid.value || !price.value || !number.value) {
        return;
      }
      const totalPrice = Number(price.value) * Number(number.value);
      const [couponRes, redRes] = await Promise.all([
        service_sys_shop.mycoupon({
          userid: userInfo.value.id,
          shopid: shopid.value,
          price: totalPrice,
          use_id: productid.value
        }),
        service_sys_redpacket.redpacketUsable({
          uid: userInfo.value.id,
          shopid: shopid.value,
          price: totalPrice,
          order_type: 2,
          use_id: productid.value
        })
      ]);
      const coupons = (((_b = couponRes == null ? void 0 : couponRes.data) == null ? void 0 : _b.code) == "200" ? couponRes.data.data : []).filter((item) => Number(item.red_type) === 0);
      const usable = ((_c = redRes == null ? void 0 : redRes.data) == null ? void 0 : _c.code) == "200" ? redRes.data.data : { platform: [], shop: [] };
      discountList.value = [
        ...coupons.map((item) => ({
          source: "coupon",
          id: Number(item.id),
          couponid: Number(item.id),
          name: item.name,
          amount: Number(item.dis_number),
          min_price: Number(item.min_price),
          overdate: item.overdate
        })),
        ...(usable.shop || []).map((item) => ({
          source: "shop",
          id: Number(item.couponid),
          couponid: Number(item.couponid),
          user_coupon_id: Number(item.id),
          name: item.name,
          amount: Number(item.amount),
          min_price: Number(item.min_price),
          overdate: item.overdate
        })),
        ...(usable.platform || []).map((item) => ({
          source: "platform",
          id: Number(item.id),
          red_packet_id: Number(item.id),
          name: item.name,
          amount: Number(item.amount),
          min_price: Number(item.min_price || 0),
          overdate: item.overtime
        }))
      ];
      if (selectedDiscount.value) {
        const still = discountList.value.find((item) => item.source === selectedDiscount.value.source && Number(item.id) === Number(selectedDiscount.value.id));
        selectedDiscount.value = still ? { ...still } : null;
      }
    };
    const finalPrice = common_vendor.computed(() => {
      var _a;
      const totalPrice = Number(price.value || 0) * Number(number.value || 0);
      const discountAmount = Number(((_a = selectedDiscount.value) == null ? void 0 : _a.amount) || 0);
      return Math.max(0, Number((totalPrice - discountAmount).toFixed(2)));
    });
    const discountText = common_vendor.computed(() => {
      if (selectedDiscount.value) {
        return `已优惠${Number(selectedDiscount.value.amount)}元`;
      }
      if (discountList.value.length) {
        return `${discountList.value.length}个可用`;
      }
      return "暂无可用";
    });
    const submitOrder = async () => {
      var _a, _b;
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      userInfo.value = utils_authGuard.getStoredUserInfo();
      let res;
      if (shouhuotype.value == 2) {
        if (!defaultAddress.value) {
          common_vendor.index.showToast({
            title: "请选择收货地址",
            icon: "none"
          });
          return;
        }
        const address = `${defaultAddress.value.province}${defaultAddress.value.city}${defaultAddress.value.district}${defaultAddress.value.place}`;
        res = await createOrderRequest(2, address);
      } else if (shouhuotype.value == 1) {
        res = await createOrderRequest(1);
      }
      if (!res || res.data.code != "200") {
        common_vendor.index.showToast({
          title: ((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.msg) || "订单创建失败，请重试",
          icon: "none"
        });
        return;
      }
      if (res && res.data.code == "200") {
        const des = guige.value;
        common_vendor.index.__f__("log", "at pages/index/tijiaoorder/tijiaoorder.vue:392", "finalPrice", finalPrice.value);
        const result = await service_sys_pay.wxpayproduct({
          uid: userInfo.value.id,
          order_id: res.data.data,
          des,
          red_packet_id: ((_b = selectedDiscount.value) == null ? void 0 : _b.source) === "platform" ? selectedDiscount.value.red_packet_id : 0
        });
        if (result.data.code == "200") {
          const payParams = result.data.data;
          await new Promise((resolve, reject) => {
            common_vendor.index.requestPayment({
              provider: "wxpay",
              timeStamp: payParams.timeStamp,
              // 时间戳
              nonceStr: payParams.nonceStr,
              // 随机字符串
              package: payParams.package,
              // 统一下单接口返回的 prepay_id 格式如：prepay_id=***
              signType: payParams.signType,
              // 签名类型
              paySign: payParams.paySign,
              // 签名
              success(res2) {
                common_vendor.index.showToast({
                  title: "支付成功",
                  icon: "success"
                });
                common_vendor.index.navigateTo({
                  // url:`/pages/my/productOrder/productorderdetail?orderid=${res.data.data}`
                  url: "/pages/index/productdetails"
                });
              },
              fail(err) {
                common_vendor.index.__f__("error", "at pages/index/tijiaoorder/tijiaoorder.vue:424", "支付失败", err);
                common_vendor.index.showToast({
                  title: "支付失败",
                  icon: "none"
                });
              },
              complete(res2) {
                common_vendor.index.__f__("log", "at pages/index/tijiaoorder/tijiaoorder.vue:431", "支付完成", res2);
              }
            });
          });
        }
      }
    };
    common_vendor.onShow(async () => {
      const legacyId = Number(common_vendor.index.getStorageSync(couponSelectionKey));
      if (legacyId) {
        common_vendor.index.removeStorageSync(couponSelectionKey);
        const found = discountList.value.find((item) => item.source !== "platform" && Number(item.id) === legacyId);
        selectedDiscount.value = found || null;
      }
      const raw = common_vendor.index.getStorageSync(discountSelectionKey);
      if (raw !== "") {
        common_vendor.index.removeStorageSync(discountSelectionKey);
        try {
          const sel = JSON.parse(raw);
          if (!sel) {
            selectedDiscount.value = null;
          } else {
            const found = discountList.value.find((item) => item.source === sel.source && Number(item.id) === Number(sel.id));
            selectedDiscount.value = found || null;
          }
        } catch (e) {
          selectedDiscount.value = null;
        }
      }
      if (!selectedDiscount.value)
        return;
      if (!discountList.value.length)
        await loadDiscounts();
    });
    common_vendor.onLoad(async (options) => {
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      userInfo.value = utils_authGuard.getStoredUserInfo();
      if (options.choosecouponId) {
        const cid = parseInt(options.choosecouponId);
        selectedDiscount.value = { source: "coupon", id: cid, couponid: cid };
      }
      if (options.from === "productdetails") {
        if (options.productid && options.skuid && options.number) {
          common_vendor.index.setStorageSync("productid", options.productid);
          common_vendor.index.setStorageSync("skuid", options.skuid);
          common_vendor.index.setStorageSync("number", options.number);
        }
      } else if (options.from === "addrlists") {
        chooseid.value = parseInt(options.chooseid);
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        userInfo.value = JSON.parse(userInfoStr);
        await getaddrlist();
      }
      productid.value = parseInt(common_vendor.index.getStorageSync("productid"));
      skuid.value = parseInt(common_vendor.index.getStorageSync("skuid"));
      number.value = parseInt(common_vendor.index.getStorageSync("number"));
      await getproductInfo();
      const skuItem = productDetails.value.sku.find((item) => item.id === skuid.value);
      smallimg.value = skuItem.small_img;
      guige.value = skuItem.name;
      price.value = parseFloat(skuItem.price);
      shouhuotype.value = skuItem.type;
      common_vendor.index.setStorageSync("shouhuotype", shouhuotype.value);
      await loadDiscounts();
    });
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          getaddrlist();
        } else {
          common_vendor.index.__f__("warn", "at pages/index/tijiaoorder/tijiaoorder.vue:514", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/tijiaoorder/tijiaoorder.vue:517", "初始化失败:", error);
      }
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
        e: shouhuotype.value == 2
      }, shouhuotype.value == 2 ? {} : {}, {
        f: shouhuotype.value == 1
      }, shouhuotype.value == 1 ? {} : {}, {
        g: shouhuotype.value == 2
      }, shouhuotype.value == 2 ? common_vendor.e({
        h: !addressLists.value.length
      }, !addressLists.value.length ? {
        i: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        j: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        k: common_vendor.o(addAddress)
      } : {}, {
        l: addressLists.value.length
      }, addressLists.value.length ? common_vendor.e({
        m: common_vendor.t(defaultAddress.value.name),
        n: common_vendor.t(defaultAddress.value.phone),
        o: common_vendor.t(defaultAddress.value.city),
        p: common_vendor.t(defaultAddress.value.district),
        q: common_vendor.t(defaultAddress.value.place),
        r: defaultAddress.value.is_default == 1
      }, defaultAddress.value.is_default == 1 ? {} : {}, {
        s: common_vendor.o(chooseotherAddr)
      }) : {}) : {}, {
        t: shouhuotype.value == 1
      }, shouhuotype.value == 1 ? {
        v: common_vendor.t((_a = shopInformation.value) == null ? void 0 : _a.shop_name),
        w: common_vendor.t(shopInformation.value.service_time),
        x: `${common_vendor.unref(config_config.baseimg)}/nav.png`,
        y: common_vendor.o(openNavigation),
        z: `${common_vendor.unref(config_config.baseimg)}/phone.png`,
        A: common_vendor.o(makePhone)
      } : {}, {
        B: smallimg.value,
        C: common_vendor.t(guige.value),
        D: common_vendor.t(price.value),
        E: common_vendor.t(number.value),
        F: common_vendor.t(price.value * number.value),
        G: common_vendor.t(discountText.value),
        H: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        I: common_vendor.o(tomorecoupon),
        J: common_vendor.o(($event) => common_vendor.index.__f__("log", "at pages/index/tijiaoorder/tijiaoorder.vue:99", selectedCouponId.value)),
        K: common_vendor.t(finalPrice.value),
        L: common_vendor.o(submitOrder),
        M: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-84ef7241"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/index/tijiaoorder/tijiaoorder.js.map
