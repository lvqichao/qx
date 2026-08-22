"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
const service_sys_shop = require("../../service/sys/shop.js");
const utils_auth = require("../../utils/auth.js");
if (!Array) {
  const _easycom_cc_myTabbar2 = common_vendor.resolveComponent("cc-myTabbar");
  _easycom_cc_myTabbar2();
}
const _easycom_cc_myTabbar = () => "../../uni_modules/cc-myTabbar/components/cc-myTabbar/cc-myTabbar.js";
if (!Math) {
  _easycom_cc_myTabbar();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const isrenzheng = common_vendor.ref("");
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    common_vendor.onReady(() => {
      common_vendor.index.hideTabBar();
    });
    let name = common_vendor.ref("户外车友tj5dih");
    common_vendor.ref(348);
    common_vendor.ref(12e3);
    const myInfo = common_vendor.computed(() => [
      {
        icon: `${config_config.baseimg}/my-ding.png`,
        text: "服务订单",
        url: "/pages/my/order/order"
      },
      {
        icon: `${config_config.baseimg}/my-ding.png`,
        text: "商品订单",
        url: "/pages/my/productOrder/index"
      },
      {
        icon: `${config_config.baseimg}/my-qian.png`,
        text: "我的钱包",
        url: "/pages/my/qianbao/qianbao"
      },
      {
        icon: `${config_config.baseimg}/my-fa.png`,
        text: "我的商店",
        url: "/pages/my/myshop/index"
      },
      {
        icon: `${config_config.baseimg}/my-fa.png`,
        text: "我的发布",
        url: "/pages/my/publish/index"
      },
      {
        icon: `${config_config.baseimg}/my-qian.png`,
        text: "招聘申请列表",
        url: "/pages/my/zhaopinlist"
      },
      {
        icon: `${config_config.baseimg}/my-che.png`,
        text: "我的车库",
        url: "/pages/my/mycheku/index"
      },
      {
        icon: `${config_config.baseimg}/my-ren.png`,
        text: "商家认证",
        url: "/pages/my/shangjiaruzhu"
      },
      {
        icon: `${config_config.baseimg}/my-shou.png`,
        text: "收货地址",
        url: "/pages/my/address/index"
      },
      {
        icon: `${config_config.baseimg}/my-kefu.png`,
        text: "在线客服",
        url: ""
      }
    ]);
    const todetail = async (item) => {
      const isLogin = await utils_auth.requireLogin();
      if (!isLogin)
        return;
      if (!item.url)
        return;
      common_vendor.index.navigateTo({
        url: item.url
      });
    };
    const toSet = () => {
      common_vendor.index.navigateTo({
        url: "/pages/my/myset/index"
      });
    };
    const shopbrands = async () => {
      const res = await service_sys_shop.shopBrand({});
      if (res.data.code == "200")
        ;
    };
    const shopTags = async () => {
      const res = await service_sys_shop.shopTag({});
      if (res.data.code == "200")
        ;
    };
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
          common_vendor.index.__f__("log", "at pages/my/index.vue:205", userInfo.value);
        } else {
          userInfo.value = null;
        }
        common_vendor.index.__f__("log", "at pages/my/index.vue:209", "用户信息", userInfo.value);
        if (userInfo.value) {
          if (userInfo.value.state == 1) {
            isrenzheng.value = "认证中";
          } else if (userInfo.value.state == 2) {
            isrenzheng.value = "已认证";
          } else if (userInfo.value.state == 3) {
            isrenzheng.value = "认证失败";
          } else if (userInfo.value.state == 4) {
            isrenzheng.value = "已注销";
          } else {
            isrenzheng.value = "";
          }
          shopbrands();
          shopTags();
          service_sys_shop.shopService();
          if (userInfo.value.state == 1) {
          }
        } else {
          common_vendor.index.__f__("warn", "at pages/my/index.vue:230", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/index.vue:233", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f;
      return common_vendor.e({
        a: common_vendor.p({
          tabBarShow: 4
        }),
        b: `${common_vendor.unref(config_config.baseimg)}/my-bg.png`,
        c: `${common_vendor.unref(config_config.baseimg)}/my-set.png`,
        d: common_vendor.unref(whiteHeight) + common_vendor.unref(titleHeight) + "px",
        e: common_vendor.o(toSet),
        f: ((_a = userInfo.value) == null ? void 0 : _a.state) == 2 && ((_b = userInfo.value) == null ? void 0 : _b.logo_img)
      }, ((_c = userInfo.value) == null ? void 0 : _c.state) == 2 && ((_d = userInfo.value) == null ? void 0 : _d.logo_img) ? {
        g: userInfo.value.logo_img
      } : {}, {
        h: common_vendor.t(((_e = userInfo.value) == null ? void 0 : _e.state) == 2 && ((_f = userInfo.value) == null ? void 0 : _f.shop_name) ? userInfo.value.shop_name : common_vendor.unref(name)),
        i: common_vendor.f(myInfo.value, (item, index, i0) => {
          return common_vendor.e({
            a: item.icon,
            b: common_vendor.t(item.text),
            c: item.text === "商家认证" && isrenzheng.value
          }, item.text === "商家认证" && isrenzheng.value ? {
            d: common_vendor.t(isrenzheng.value)
          } : {
            e: `${common_vendor.unref(config_config.baseimg)}/more.png`
          }, {
            f: index,
            g: common_vendor.o(($event) => todetail(item), index)
          });
        }),
        j: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f97bc692"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/index.js.map
