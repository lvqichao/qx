"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_product = require("../../../service/sys/product.js");
const service_sys_user = require("../../../service/sys/user.js");
const service_sys_shop = require("../../../service/sys/shop.js");
const service_sys_pay = require("../../../service/sys/pay.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
const utils_auth = require("../../../utils/auth.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const _sfc_main = {
  __name: "tijiaoorder",
  setup(__props) {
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
      return await service_sys_product.createOrder({
        userid: userInfo.value.id,
        shopid: shopid.value,
        productid: productid.value,
        skuid: skuid.value,
        oneprice: (_a = productDetails.value.sku.find((item) => item.id === skuid.value)) == null ? void 0 : _a.price,
        number: number.value,
        sendtype,
        address
      });
    };
    const openNavigation = () => {
      common_vendor.index.__f__("log", "at pages/index/tijiaoorder/tijiaoorder.vue:224", "open");
      common_vendor.index.openLocation({
        latitude: parseFloat(shopInformation.value.latitude),
        longitude: parseFloat(shopInformation.value.longitude),
        name: shopInformation.value.shop_name,
        address: shopInformation.value.place,
        scale: 18
        // 缩放比例
      });
    };
    const makePhone = () => {
      common_vendor.index.makePhoneCall({
        phoneNumber: shopInformation.value.contact_phone
      });
    };
    const submitOrder = async () => {
      var _a, _b;
      const isLogin = await utils_auth.requireLogin();
      if (!isLogin)
        return;
      if (!((_a = userInfo.value) == null ? void 0 : _a.id)) {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          try {
            userInfo.value = typeof userInfoStr === "string" ? JSON.parse(userInfoStr) : userInfoStr;
          } catch (error) {
            userInfo.value = null;
          }
        }
      }
      if (!((_b = userInfo.value) == null ? void 0 : _b.id)) {
        common_vendor.index.showToast({ title: "登录信息未准备好，请重试", icon: "none" });
        return;
      }
      if (shouhuotype.value === 2) {
        await getaddrlist();
        if (!defaultAddress.value) {
          common_vendor.index.showToast({ title: "请先添加收货地址", icon: "none" });
          return;
        }
      }
      let res;
      if (shouhuotype.value == 2) {
        const address = `${defaultAddress.value.province}${defaultAddress.value.city}${defaultAddress.value.district}${defaultAddress.value.place}`;
        res = await createOrderRequest(2, address);
      } else if (shouhuotype.value == 1) {
        res = await createOrderRequest(1);
      }
      if (res && res.data.code == "200") {
        const des = `用户ID${userInfo.value.id}购买了商品ID${productid.value}的${guige.value}规格${number.value}件`;
        const result = await service_sys_pay.wxpayproduct({
          uid: userInfo.value.id,
          order_id: res.data.data,
          des,
          address: shouhuotype.value == 2 ? `${defaultAddress.value.province}${defaultAddress.value.city}${defaultAddress.value.district}${defaultAddress.value.place}` : "",
          money: price.value * number.value * 100
          // money:0.01*100,
        });
        if (result.data.code == "200") {
          const payParams = result.data.data;
          await new Promise((resolve, reject) => {
            common_vendor.wx$1.requestPayment({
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
              success(payRes) {
                common_vendor.wx$1.showToast({
                  title: "支付成功",
                  icon: "success"
                });
                common_vendor.index.setStorageSync("refreshProductOrderList", "1");
                common_vendor.index.redirectTo({
                  url: `/pages/my/productOrder/productorderdetail?orderid=${res.data.data}`
                });
              },
              fail(err) {
                common_vendor.index.__f__("error", "at pages/index/tijiaoorder/tijiaoorder.vue:309", "支付失败", err);
              },
              complete(res2) {
                common_vendor.index.__f__("log", "at pages/index/tijiaoorder/tijiaoorder.vue:316", "支付完成", res2);
              }
            });
          });
        }
      }
    };
    common_vendor.onLoad(async (options) => {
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
      common_vendor.index.__f__("log", "at pages/index/tijiaoorder/tijiaoorder.vue:348", shouhuotype.value);
      common_vendor.index.setStorageSync("shouhuotype", shouhuotype.value);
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
          common_vendor.index.__f__("warn", "at pages/index/tijiaoorder/tijiaoorder.vue:364", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/tijiaoorder/tijiaoorder.vue:367", "初始化失败:", error);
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
        G: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        H: common_vendor.t(price.value * number.value),
        I: common_vendor.o(submitOrder),
        J: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-84ef7241"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/index/tijiaoorder/tijiaoorder.js.map
