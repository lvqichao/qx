"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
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
  __name: "news",
  setup(__props) {
    common_vendor.onReady(() => {
      common_vendor.index.hideTabBar();
    });
    const openNews = async () => {
      if (!await utils_authGuard.ensureLogin())
        return;
    };
    let newsList = common_vendor.ref([
      {
        icon: `${config_config.baseimg}/news1.png`,
        text: "系统消息",
        news: "多种物品上新，快来看看吧...",
        time: "13:16",
        unreadNum: 1
      },
      {
        icon: `${config_config.baseimg}/news2.png`,
        text: "王师傅",
        news: "马上到达指定地点，请保持通话",
        time: "13:16",
        unreadNum: 0
      },
      {
        icon: `${config_config.baseimg}/news3.png`,
        text: "王师傅",
        news: "马上到达指定地点，请保持通话",
        time: "13:16",
        unreadNum: 0
      },
      {
        icon: `${config_config.baseimg}/news4.png`,
        text: "王师傅",
        news: "马上到达指定地点，请保持通话",
        time: "13:16",
        unreadNum: 0
      },
      {
        icon: `${config_config.baseimg}/news5.png`,
        text: "王师傅",
        news: "马上到达指定地点，请保持通话",
        time: "13:16",
        unreadNum: 0
      }
    ]);
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          tabBarShow: 3
        }),
        b: `${common_vendor.unref(config_config.baseimg)}/news-bg.png`,
        c: common_vendor.f(common_vendor.unref(newsList), (item, index, i0) => {
          return {
            a: item.icon,
            b: common_vendor.t(item.text),
            c: common_vendor.t(item.time),
            d: common_vendor.t(item.news),
            e: common_vendor.t(item.unreadNum),
            f: item.unreadNum > 0,
            g: index,
            h: common_vendor.o(($event) => openNews(), index)
          };
        }),
        d: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-24bc9d41"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/news/news.js.map
