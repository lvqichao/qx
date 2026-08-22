"use strict";
const common_vendor = require("../../../common/vendor.js");
const service_sys_redpacket = require("../../../service/sys/redpacket.js");
const utils_authGuard = require("../../../utils/authGuard.js");
const _sfc_main = {
  __name: "redpacket",
  setup(__props) {
    const activeTab = common_vendor.ref("all");
    const platformList = common_vendor.ref([]);
    const shopList = common_vendor.ref([]);
    const tabs = [
      { label: "全部", value: "all" },
      { label: "平台红包", value: "platform" },
      { label: "商家红包", value: "shop" }
    ];
    const allList = common_vendor.computed(() => [...platformList.value, ...shopList.value]);
    const visibleList = common_vendor.computed(() => activeTab.value === "all" ? allList.value : allList.value.filter((item) => item.source === activeTab.value));
    const usableCount = common_vendor.computed(() => allList.value.filter((item) => Number(item.status) === 0).length);
    const formatAmount = (amount) => Number.isInteger(Number(amount)) ? Number(amount) : Number(amount || 0).toFixed(2);
    const statusText = (status) => ({ 0: "可使用", 1: "已使用", 2: "已过期", 3: "已退回" })[Number(status)] || "不可用";
    const conditionText = (item) => item.source === "platform" ? item.scope_label || "全场通用" : Number(item.min_price) > 0 ? `满 ${item.min_price} 元可用` : "到店支付可用";
    const loadMine = async () => {
      var _a, _b, _c, _d;
      if (!await utils_authGuard.ensureLogin())
        return;
      const userInfo = utils_authGuard.getStoredUserInfo();
      try {
        const res = await service_sys_redpacket.redpacketMine({ uid: userInfo.id });
        platformList.value = ((_b = (_a = res == null ? void 0 : res.data) == null ? void 0 : _a.data) == null ? void 0 : _b.platform) || [];
        shopList.value = ((_d = (_c = res == null ? void 0 : res.data) == null ? void 0 : _c.data) == null ? void 0 : _d.shop) || [];
      } catch (error) {
        platformList.value = [];
        shopList.value = [];
      }
    };
    const toReceive = () => common_vendor.index.navigateTo({ url: "/pages/index/redpacket" });
    common_vendor.onShow(loadMine);
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(usableCount.value),
        b: common_vendor.t(platformList.value.length),
        c: common_vendor.t(shopList.value.length),
        d: common_vendor.f(tabs, (tab, k0, i0) => {
          return {
            a: common_vendor.t(tab.label),
            b: tab.value,
            c: activeTab.value === tab.value ? 1 : "",
            d: common_vendor.o(($event) => activeTab.value = tab.value, tab.value)
          };
        }),
        e: visibleList.value.length
      }, visibleList.value.length ? {
        f: common_vendor.f(visibleList.value, (item, k0, i0) => {
          return {
            a: common_vendor.t(formatAmount(item.amount)),
            b: common_vendor.t(item.source === "platform" ? "平台红包" : "商家红包"),
            c: common_vendor.n(item.source),
            d: common_vendor.t(item.name),
            e: common_vendor.t(conditionText(item)),
            f: common_vendor.t(item.overtime ? `有效期至 ${String(item.overtime).slice(0, 10)}` : "长期有效"),
            g: common_vendor.t(statusText(item.status)),
            h: common_vendor.n(`status-${item.status}`),
            i: `${item.source}-${item.id}`,
            j: item.status !== 0 ? 1 : ""
          };
        })
      } : {
        g: common_vendor.o(toReceive)
      }, {
        h: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-91a0d513"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/redpacket/redpacket.js.map
