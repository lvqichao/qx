"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_redpacket = require("../../service/sys/redpacket.js");
const service_sys_shop = require("../../service/sys/shop.js");
const utils_authGuard = require("../../utils/authGuard.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const _sfc_main = {
  __name: "redpacket",
  setup(__props) {
    const list = common_vendor.ref([]);
    const formatAmount = (amount) => {
      const number = Number(amount || 0);
      return Number.isInteger(number) ? number : number.toFixed(2);
    };
    const canReceive = (item) => Number(item.left_count) > 0 && Number(item.received_count) < Number(item.per_user_limit || 1);
    const receiveText = (item) => {
      if (Number(item.left_count) <= 0)
        return "已领完";
      return canReceive(item) ? "立即领取" : "已领取";
    };
    const validText = (item) => item.valid_end ? `有效期至 ${String(item.valid_end).slice(0, 10)}` : "长期有效";
    const footerText = (item) => {
      if (item.source === "shop") {
        const min = Number(item.min_price);
        return `每人限领 1 份 · 仅限该商家使用${min > 0 ? ` · 满 ${min} 元可用` : ""}`;
      }
      return `每人限领 ${item.per_user_limit || 1} 份 · 结算时自动抵扣`;
    };
    const loadList = async () => {
      var _a;
      const userInfo = utils_authGuard.getStoredUserInfo();
      try {
        const res = await service_sys_redpacket.redpacketList({ uid: (userInfo == null ? void 0 : userInfo.id) || 0 }, { hideErrorToast: true });
        list.value = ((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.data) || [];
      } catch (error) {
        list.value = [];
      }
    };
    const receive = async (item) => {
      if (!canReceive(item))
        return;
      if (!await utils_authGuard.ensureLogin())
        return;
      const userInfo = utils_authGuard.getStoredUserInfo();
      try {
        if (item.source === "shop") {
          await service_sys_shop.getcoupon({ userid: userInfo.id, couponid: item.id, shopid: item.shopid });
        } else {
          await service_sys_redpacket.redpacketReceive({ uid: userInfo.id, red_packet_id: item.id });
        }
        common_vendor.index.showToast({ title: "领取成功", icon: "success" });
        await loadList();
      } catch (error) {
      }
    };
    const toMine = async () => {
      if (!await utils_authGuard.ensureLogin())
        return;
      common_vendor.index.navigateTo({ url: "/pages/my/redpacket/redpacket" });
    };
    const goback = () => {
      const pages = getCurrentPages();
      if (pages.length > 1) {
        common_vendor.index.navigateBack();
      } else {
        common_vendor.index.switchTab({ url: "/pages/index/index" });
      }
    };
    common_vendor.onShow(loadList);
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(goback),
        b: common_vendor.p({
          size: "22",
          color: "#ffffff",
          name: "arrow-left"
        }),
        c: common_vendor.o(toMine),
        d: common_vendor.t(list.value.length),
        e: list.value.length
      }, list.value.length ? {
        f: common_vendor.f(list.value, (item, k0, i0) => {
          return common_vendor.e({
            a: common_vendor.t(formatAmount(item.amount)),
            b: common_vendor.t(item.source === "shop" ? "商家红包" : "平台红包"),
            c: common_vendor.n(item.source),
            d: common_vendor.t(item.name),
            e: item.source === "shop" && item.shop_name
          }, item.source === "shop" && item.shop_name ? {
            f: common_vendor.t(item.shop_name)
          } : {}, {
            g: common_vendor.t(item.scope_label),
            h: common_vendor.t(item.left_count),
            i: common_vendor.t(validText(item)),
            j: common_vendor.t(receiveText(item)),
            k: common_vendor.o(($event) => receive(item), `${item.source}-${item.id}`),
            l: common_vendor.t(footerText(item)),
            m: `${item.source}-${item.id}`,
            n: !canReceive(item) ? 1 : ""
          });
        })
      } : {}, {
        g: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-20b4c42b"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/redpacket.js.map
