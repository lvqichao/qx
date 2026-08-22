"use strict";
const common_vendor = require("../../../common/vendor.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
const utils_auth = require("../../../utils/auth.js");
const service_sys_shop = require("../../../service/sys/shop.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const _sfc_main = {
  __name: "redpacket",
  setup(__props) {
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const list = common_vendor.ref([]);
    const loading = common_vendor.ref(true);
    const loadError = common_vendor.ref("");
    const parseUserInfo = () => {
      const userInfoData = common_vendor.index.getStorageSync("userInfo");
      if (!userInfoData)
        return null;
      if (typeof userInfoData === "object")
        return userInfoData;
      try {
        return JSON.parse(userInfoData);
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myshop/redpacket.vue:68", "商家信息解析失败", error);
        return null;
      }
    };
    const statusText = (status) => {
      if (status === 1)
        return "已领完";
      if (status === 2)
        return "已过期";
      return "进行中";
    };
    const statusClass = (status) => {
      if (status === 1)
        return "over";
      if (status === 2)
        return "over";
      return "active";
    };
    const getList = async () => {
      var _a;
      const userInfo = parseUserInfo();
      if (!(userInfo == null ? void 0 : userInfo.id)) {
        loading.value = false;
        loadError.value = "未获取到商家信息，请重新登录后再试";
        return;
      }
      loading.value = true;
      loadError.value = "";
      try {
        const res = await service_sys_shop.shopRedPacketList({
          shopid: userInfo.id
        }, {
          hideLoad: true,
          hideErrorToast: true
        });
        list.value = Array.isArray((_a = res.data) == null ? void 0 : _a.data) ? res.data.data : [];
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myshop/redpacket.vue:103", "红包列表加载失败", error);
        list.value = [];
        loadError.value = (error == null ? void 0 : error.msg) || (error == null ? void 0 : error.message) || "请检查网络后重试";
      } finally {
        loading.value = false;
      }
    };
    const toAddRedPacket = () => {
      common_vendor.index.navigateTo({ url: "/pages/my/myshop/addredpacket" });
    };
    const goback = () => {
      common_vendor.index.navigateBack({
        fail: () => {
          common_vendor.index.switchTab({ url: "/pages/my/index" });
        }
      });
    };
    common_vendor.onShow(async () => {
      if (!await utils_auth.requireLogin())
        return;
      getList();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: common_vendor.o(toAddRedPacket),
        e: common_vendor.unref(titleHeight) + "px",
        f: loading.value
      }, loading.value ? {} : loadError.value ? {
        h: common_vendor.t(loadError.value),
        i: common_vendor.o(getList)
      } : !list.value.length ? {} : {
        k: common_vendor.f(list.value, (item, k0, i0) => {
          return common_vendor.e({
            a: common_vendor.t(item.dis_number),
            b: common_vendor.t(item.name || "未命名红包"),
            c: common_vendor.t(item.min_price || 0),
            d: common_vendor.t(statusText(item.status)),
            e: common_vendor.n(statusClass(item.status)),
            f: item.des
          }, item.des ? {
            g: common_vendor.t(item.des)
          } : {}, {
            h: common_vendor.t(item.count),
            i: common_vendor.t(item.overdate ? "有效期至 " + item.overdate : "长期有效"),
            j: item.id
          });
        })
      }, {
        g: loadError.value,
        j: !list.value.length,
        l: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-d2168020"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/myshop/redpacket.js.map
