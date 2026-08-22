"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
const service_sys_shop = require("../../service/sys/shop.js");
const utils_authGuard = require("../../utils/authGuard.js");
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
    let name = common_vendor.ref("点击登录");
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
        icon: `${config_config.baseimg}/my-fa.png`,
        text: "我的红包",
        url: "/pages/my/redpacket/redpacket"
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
        text: "我的认证",
        url: "/pages/my/mycertify/mycertify"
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
    const toMyInfo = async () => {
      if (!await utils_authGuard.ensureLogin())
        return;
      common_vendor.index.navigateTo({
        url: "/pages/my/myinfo"
      });
    };
    const todetail = async (item) => {
      var _a;
      if (!await utils_authGuard.ensureLogin())
        return;
      if (item.text === "我的认证" && String(((_a = userInfo.value) == null ? void 0 : _a.state) ?? "") === "2") {
        return;
      }
      if (item.url) {
        common_vendor.index.navigateTo({
          url: item.url
        });
      }
    };
    const toSet = async () => {
      if (!await utils_authGuard.ensureLogin())
        return;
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
    const setCertificationText = () => {
      var _a;
      const state = String(((_a = userInfo.value) == null ? void 0 : _a.state) ?? "");
      if (state === "1") {
        isrenzheng.value = "认证中";
      } else if (state === "2") {
        isrenzheng.value = "已认证";
      } else if (state === "3") {
        isrenzheng.value = "认证失败";
      } else if (state === "4") {
        isrenzheng.value = "已注销";
      } else {
        isrenzheng.value = "";
      }
    };
    const loadUserInfo = async () => {
      const userInfoStr = common_vendor.index.getStorageSync("userInfo");
      if (!userInfoStr) {
        userInfo.value = null;
        isrenzheng.value = "";
        return;
      }
      userInfo.value = await utils_authGuard.refreshStoredUserInfo();
      setCertificationText();
    };
    common_vendor.onShow(() => {
      loadUserInfo();
    });
    common_vendor.onMounted(async () => {
      try {
        await loadUserInfo();
        if (userInfo.value) {
          common_vendor.index.__f__("log", "at pages/my/index.vue:221", "isrenzheng", isrenzheng.value);
          shopbrands();
          shopTags();
          service_sys_shop.shopService();
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/index.vue:227", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d;
      return {
        a: common_vendor.p({
          tabBarShow: 4
        }),
        b: `${common_vendor.unref(config_config.baseimg)}/my-bg.png`,
        c: `${common_vendor.unref(config_config.baseimg)}/my-set.png`,
        d: common_vendor.unref(whiteHeight) + common_vendor.unref(titleHeight) + "px",
        e: common_vendor.o(toSet),
        f: ((_a = userInfo.value) == null ? void 0 : _a.head_img) ? (_b = userInfo.value) == null ? void 0 : _b.head_img : `${common_vendor.unref(config_config.baseimg)}/my-kong.png`,
        g: common_vendor.t(((_c = userInfo.value) == null ? void 0 : _c.nickname) ? (_d = userInfo.value) == null ? void 0 : _d.nickname : common_vendor.unref(name)),
        h: common_vendor.o(toMyInfo),
        i: common_vendor.f(myInfo.value, (item, index, i0) => {
          return common_vendor.e({
            a: item.icon,
            b: common_vendor.t(item.text),
            c: item.text === "我的认证" && isrenzheng.value
          }, item.text === "我的认证" && isrenzheng.value ? {
            d: common_vendor.t(isrenzheng.value)
          } : {
            e: `${common_vendor.unref(config_config.baseimg)}/more.png`
          }, {
            f: index,
            g: common_vendor.o(($event) => todetail(item), index)
          });
        }),
        j: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f97bc692"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/index.js.map
