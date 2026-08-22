"use strict";
const common_vendor = require("../../../common/vendor.js");
const service_sys_service = require("../../../service/sys/service.js");
const service_sys_shop = require("../../../service/sys/shop.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
const utils_auth = require("../../../utils/auth.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _easycom_up_tabs2 = common_vendor.resolveComponent("up-tabs");
  (_easycom_up_icon2 + _easycom_up_tabs2)();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_up_tabs = () => "../../../uni_modules/uview-plus/components/u-tabs/u-tabs.js";
if (!Math) {
  (_easycom_up_icon + _easycom_up_tabs)();
}
const REFRESH_INTERVAL = 5e3;
const _sfc_main = {
  __name: "order",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const orderlists = common_vendor.ref([]);
    const allorderlists = common_vendor.ref([]);
    const currentIndex = common_vendor.ref(0);
    const entry = common_vendor.ref("my");
    const serviceTypes = common_vendor.ref([{ id: 1, name: "道路救援" }, { id: 2, name: "预约上门" }]);
    const services = common_vendor.ref([]);
    const rescueItems = common_vendor.ref([]);
    const getServiceName = (serviceid) => {
      const s = services.value.find((service) => service.id === serviceid);
      if (s)
        return s.name;
      const r = rescueItems.value.find((service) => service.id === serviceid);
      return r ? r.name : "";
    };
    const two = common_vendor.ref([]);
    const three = common_vendor.ref([]);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const refreshTimer = common_vendor.ref(null);
    const list2 = common_vendor.ref([
      { name: "全部" },
      { name: "待支付", badge: { value: common_vendor.computed(() => two.value.length) } },
      { name: "待完成", badge: { value: common_vendor.computed(() => three.value.length) } },
      { name: "已完成" }
    ]);
    const changeNav = (e) => {
      currentIndex.value = e.index;
      if (currentIndex.value == 0) {
        orderlists.value = allorderlists.value;
      } else if (currentIndex.value == 1) {
        orderlists.value = allorderlists.value.filter((item) => item.state === 1 && item.type == 1);
      } else if (currentIndex.value == 2) {
        orderlists.value = allorderlists.value.filter((item) => item.state === 2 && item.user_confirm == 0 || item.type == 2 && item.accepttime && item.user_confirm == 0);
      } else if (currentIndex.value == 3) {
        orderlists.value = allorderlists.value.filter((item) => item.user_confirm == 1);
      }
    };
    const shopServices = async () => {
      var _a;
      const [svc, rescue] = await Promise.all([
        service_sys_shop.shopService({}),
        service_sys_shop.rescueList({}).catch(() => null)
      ]);
      if (svc && svc.data.code == "200") {
        services.value = svc.data.data;
      }
      const list = [];
      (((_a = rescue == null ? void 0 : rescue.data) == null ? void 0 : _a.data) || []).forEach((c) => {
        (c.items || []).forEach((i) => list.push({ id: i.id, name: i.name }));
      });
      rescueItems.value = list;
    };
    const orderLists = async () => {
      const res = await service_sys_service.ownOrder({
        userid: userInfo.value.id,
        identity: 2
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/order/order.vue:143", "维修过的服务订单", res);
        allorderlists.value = res.data.data;
        changeNav({ index: currentIndex.value });
        two.value = allorderlists.value.filter((item) => item.state === 1 && item.type == 1);
        three.value = allorderlists.value.filter((item) => item.state === 2 && item.user_confirm == 0 || item.type == 2 && item.accepttime && item.user_confirm == 0);
        common_vendor.index.setStorageSync("ordercount", JSON.stringify(two.value.length + three.value.length));
      }
    };
    function timeDifference(timeStr) {
      const iosCompatibleStr = timeStr.replace(/-/g, "/").replace("T", " ").split(".")[0];
      const pastTime = new Date(iosCompatibleStr);
      const currentTime = /* @__PURE__ */ new Date();
      const timeDifferenceMs = currentTime - pastTime;
      if (timeDifferenceMs < 0) {
        return "刚刚";
      }
      const days = Math.floor(timeDifferenceMs / (1e3 * 60 * 60 * 24));
      const hours = Math.floor(timeDifferenceMs % (1e3 * 60 * 60 * 24) / (1e3 * 60 * 60));
      const minutes = Math.floor(timeDifferenceMs % (1e3 * 60 * 60) / (1e3 * 60));
      if (days > 0) {
        return `${days}天前`;
      } else if (hours > 0) {
        return `${hours}小时前`;
      } else {
        return `${minutes}分钟前`;
      }
    }
    const changeTime = (timeStr) => {
      if (!timeStr || typeof timeStr !== "string") {
        common_vendor.index.__f__("error", "at pages/my/order/order.vue:176", "Invalid input: timeStr must be a valid string");
        return "";
      }
      return timeStr.replace(/-/g, "/").replace("T", " ").split(".")[0];
    };
    const sortedJobLists = common_vendor.computed(() => {
      return orderlists.value.slice().sort((a, b) => {
        const dateA = new Date(changeTime(a.addtime)).getTime();
        const dateB = new Date(changeTime(b.addtime)).getTime();
        return dateB - dateA;
      });
    });
    const toJieDan = (orderid) => {
      common_vendor.index.navigateTo({
        url: `/pages/my/jieorder/orderdetail?orderid=${orderid}&from=order&entry=${entry.value}`
      });
    };
    const goback = () => {
      common_vendor.index.switchTab({
        url: entry.value === "home" ? "/pages/index/index" : "/pages/my/index"
      });
    };
    common_vendor.onLoad((options) => {
      entry.value = options.entry === "home" ? "home" : "my";
    });
    const initPageData = () => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          shopServices();
          orderLists();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/order/order.vue:218", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/order/order.vue:221", "初始化失败:", error);
      }
    };
    const startAutoRefresh = () => {
      if (refreshTimer.value || !userInfo.value)
        return;
      refreshTimer.value = setInterval(orderLists, REFRESH_INTERVAL);
    };
    const stopAutoRefresh = () => {
      if (!refreshTimer.value)
        return;
      clearInterval(refreshTimer.value);
      refreshTimer.value = null;
    };
    common_vendor.onMounted(async () => {
      if (!await utils_auth.requireLogin())
        return;
      initPageData();
      startAutoRefresh();
    });
    common_vendor.onShow(async () => {
      if (!await utils_auth.requireLogin())
        return;
      initPageData();
      startAutoRefresh();
    });
    common_vendor.onHide(stopAutoRefresh);
    common_vendor.onUnmounted(stopAutoRefresh);
    return (_ctx, _cache) => {
      return {
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: common_vendor.unref(titleHeight) + "px",
        e: common_vendor.o(changeNav),
        f: common_vendor.p({
          list: list2.value,
          lineWidth: "90",
          lineColor: "#F3AC40",
          activeStyle: {
            color: "#303133",
            fontWeight: "bold",
            transform: "scale(1.05)"
          },
          inactiveStyle: {
            color: "#606266",
            transform: "scale(1)"
          },
          itemStyle: "text-align:center; padding-left: 15px; padding-right: 15px; height: 50px;width:80px"
        }),
        g: common_vendor.f(sortedJobLists.value, (item, index, i0) => {
          var _a;
          return common_vendor.e({
            a: common_vendor.t(getServiceName(item.serviceid)),
            b: common_vendor.t((_a = serviceTypes.value.find((ite) => ite.id === item.type)) == null ? void 0 : _a.name),
            c: item.type == 2
          }, item.type == 2 ? {
            d: common_vendor.t(item.servetime)
          } : {}, {
            e: item.state == 2 && item.user_confirm == 1
          }, item.state == 2 && item.user_confirm == 1 ? {
            f: common_vendor.t(item.price2)
          } : {
            g: common_vendor.t(item.accepttime ? item.accepttime : "去接单")
          }, {
            h: item.state == 0
          }, item.state == 0 ? {} : {}, {
            i: item.type == 1 && item.state == 1
          }, item.type == 1 && item.state == 1 ? {} : {}, {
            j: item.state == 2 && item.user_confirm == 0
          }, item.state == 2 && item.user_confirm == 0 ? {} : {}, {
            k: item.state == 3
          }, item.state == 3 ? {} : {}, {
            l: common_vendor.t(item.user_confirm == 1 ? "已完成" : ""),
            m: common_vendor.t(item.place),
            n: common_vendor.t(timeDifference(item.addtime)),
            o: index,
            p: common_vendor.o(($event) => toJieDan(item.id), index)
          });
        }),
        h: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-9e99aef2"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/order/order.js.map
