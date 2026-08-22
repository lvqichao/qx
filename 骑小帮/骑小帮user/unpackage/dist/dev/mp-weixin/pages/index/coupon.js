"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_shop = require("../../service/sys/shop.js");
const service_sys_redpacket = require("../../service/sys/redpacket.js");
const utils_authGuard = require("../../utils/authGuard.js");
const discountSelectionKey = "selectedOrderDiscount";
const _sfc_main = {
  __name: "coupon",
  setup(__props) {
    const shopid = common_vendor.ref();
    const productid = common_vendor.ref();
    const price = common_vendor.ref();
    const discountList = common_vendor.ref([]);
    const selectedKey = common_vendor.ref("");
    const sourceLabel = (source) => ({ coupon: "优惠券", shop: "商家红包", platform: "平台红包" })[source] || "";
    const validText = (item) => item.overdate ? `有效期至 ${String(item.overdate).slice(0, 10)}` : "长期有效";
    const itemKey = (item) => `${item.source}-${item.id}`;
    const isSelected = (item) => selectedKey.value === itemKey(item);
    const selectItem = (item) => {
      selectedKey.value = itemKey(item);
    };
    const chooseNone = () => {
      selectedKey.value = "";
    };
    const loadDiscounts = async () => {
      var _a, _b;
      const userInfo = utils_authGuard.getStoredUserInfo();
      if (!(userInfo == null ? void 0 : userInfo.id) || !shopid.value || !productid.value || !price.value)
        return;
      const totalPrice = Number(price.value);
      const [couponRes, redRes] = await Promise.all([
        service_sys_shop.mycoupon({ userid: userInfo.id, shopid: shopid.value, price: totalPrice, use_id: productid.value }),
        service_sys_redpacket.redpacketUsable({ uid: userInfo.id, shopid: shopid.value, price: totalPrice, order_type: 2, use_id: productid.value })
      ]);
      const coupons = (((_a = couponRes == null ? void 0 : couponRes.data) == null ? void 0 : _a.code) == "200" ? couponRes.data.data : []).filter((item) => Number(item.red_type) === 0);
      const usable = ((_b = redRes == null ? void 0 : redRes.data) == null ? void 0 : _b.code) == "200" ? redRes.data.data : { platform: [], shop: [] };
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
    };
    const submitSelection = () => {
      if (selectedKey.value) {
        const item = discountList.value.find((i) => itemKey(i) === selectedKey.value);
        common_vendor.index.setStorageSync(discountSelectionKey, JSON.stringify({ source: item.source, id: item.id }));
      } else {
        common_vendor.index.setStorageSync(discountSelectionKey, JSON.stringify(null));
      }
      common_vendor.index.navigateBack();
    };
    common_vendor.onLoad((options) => {
      shopid.value = Number(options.shopid);
      productid.value = Number(options.productid);
      price.value = Number(options.price);
    });
    common_vendor.onMounted(() => {
      loadDiscounts();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(chooseNone),
        b: discountList.value.length
      }, discountList.value.length ? {
        c: common_vendor.f(discountList.value, (item, k0, i0) => {
          return {
            a: common_vendor.t(item.amount),
            b: common_vendor.n(item.source),
            c: common_vendor.t(item.name),
            d: common_vendor.t(sourceLabel(item.source)),
            e: common_vendor.n(item.source),
            f: common_vendor.t(item.min_price || 0),
            g: common_vendor.t(validText(item)),
            h: isSelected(item) ? 1 : "",
            i: `${item.source}-${item.id}`,
            j: isSelected(item) ? 1 : "",
            k: common_vendor.o(($event) => selectItem(item), `${item.source}-${item.id}`)
          };
        })
      } : {}, {
        d: common_vendor.o(submitSelection),
        e: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-46215363"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/coupon.js.map
