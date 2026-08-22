"use strict";
const common_vendor = require("../../../common/vendor.js");
const service_sys_service = require("../../../service/sys/service.js");
const service_sys_shop = require("../../../service/sys/shop.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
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
const ORDER_STATUS_PATCHES_KEY = "serviceOrderStatusPatches";
const _sfc_main = {
  __name: "order",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const orderlists = common_vendor.ref([]);
    const allorderlists = common_vendor.ref([]);
    const currentIndex = common_vendor.ref(0);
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
    const cancelled = common_vendor.ref([]);
    const getOrderStatusPatches = () => {
      const storedPatches = common_vendor.index.getStorageSync(ORDER_STATUS_PATCHES_KEY);
      if (!storedPatches)
        return {};
      try {
        return typeof storedPatches === "string" ? JSON.parse(storedPatches) : storedPatches;
      } catch (error) {
        common_vendor.index.removeStorageSync(ORDER_STATUS_PATCHES_KEY);
        return {};
      }
    };
    const applyOrderStatusPatches = (orders) => {
      const patches = getOrderStatusPatches();
      const pendingPatches = {};
      const mergedOrders = orders.map((item) => {
        const patch = patches[String(item.id)];
        if (!patch)
          return item;
        if (Number(item.state) === Number(patch.state) && Number(item.user_confirm) === Number(patch.user_confirm)) {
          return item;
        }
        pendingPatches[String(item.id)] = patch;
        return {
          ...item,
          state: patch.state,
          user_confirm: patch.user_confirm
        };
      });
      if (Object.keys(pendingPatches).length) {
        common_vendor.index.setStorageSync(ORDER_STATUS_PATCHES_KEY, JSON.stringify(pendingPatches));
      } else {
        common_vendor.index.removeStorageSync(ORDER_STATUS_PATCHES_KEY);
      }
      return mergedOrders;
    };
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const list2 = common_vendor.ref([
      { name: "全部" },
      { name: "待接单", badge: { value: common_vendor.computed(() => two.value.length) } },
      { name: "待完成", badge: { value: common_vendor.computed(() => three.value.length) } },
      { name: "已完成" },
      { name: "已取消", badge: { value: common_vendor.computed(() => cancelled.value.length) } }
    ]);
    const applyOrderFilter = () => {
      if (currentIndex.value == 0) {
        orderlists.value = allorderlists.value.filter((item) => Number(item.state) !== 3);
      } else if (currentIndex.value == 1) {
        orderlists.value = allorderlists.value.filter((item) => Number(item.state) === 0);
      } else if (currentIndex.value == 2) {
        orderlists.value = allorderlists.value.filter((item) => (Number(item.state) === 1 || Number(item.state) === 2) && Number(item.user_confirm) === 0);
      } else if (currentIndex.value == 3) {
        orderlists.value = allorderlists.value.filter((item) => Number(item.state) !== 3 && Number(item.user_confirm) === 1);
      } else if (currentIndex.value == 4) {
        orderlists.value = allorderlists.value.filter((item) => Number(item.state) === 3);
      }
    };
    const changeNav = (e) => {
      currentIndex.value = e.index;
      applyOrderFilter();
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
        identity: 1
      });
      if (res.data.code == "200") {
        const serverOrders = Array.isArray(res.data.data) ? res.data.data : [];
        allorderlists.value = applyOrderStatusPatches(serverOrders);
        two.value = allorderlists.value.filter((item) => Number(item.state) === 0);
        three.value = allorderlists.value.filter((item) => (Number(item.state) === 1 || Number(item.state) === 2) && Number(item.user_confirm) === 0);
        cancelled.value = allorderlists.value.filter((item) => Number(item.state) === 3);
        applyOrderFilter();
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
      } else if (minutes < 1) {
        return "刚刚";
      } else {
        return `${minutes}分钟前`;
      }
    }
    const changeTime = (timeStr) => {
      if (!timeStr || typeof timeStr !== "string") {
        common_vendor.index.__f__("error", "at pages/my/order/order.vue:220", "Invalid input: timeStr must be a valid string");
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
    const toOrderDetail = (orderid) => {
      common_vendor.index.__f__("log", "at pages/my/order/order.vue:236", orderid);
      common_vendor.index.navigateTo({
        url: `/pages/my/order/orderdetail?orderid=${orderid}`
      });
    };
    const goback = () => {
      common_vendor.index.navigateBack();
    };
    common_vendor.onShow(async () => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        userInfo.value = userInfoStr ? JSON.parse(userInfoStr) : null;
        const targetTab = common_vendor.index.getStorageSync("serviceOrderTargetTab");
        if (targetTab === "cancelled") {
          currentIndex.value = 4;
          common_vendor.index.removeStorageSync("serviceOrderTargetTab");
        }
        if (userInfo.value) {
          if (!services.value.length) {
            shopServices().catch((error) => common_vendor.index.__f__("error", "at pages/my/order/order.vue:255", "获取服务项目失败:", error));
          }
          await orderLists();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/order/order.vue:259", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/order/order.vue:262", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a;
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        c: common_vendor.o(goback),
        d: common_vendor.unref(titleHeight) + "px",
        e: common_vendor.o(changeNav),
        f: common_vendor.p({
          list: list2.value,
          current: currentIndex.value,
          lineWidth: "80",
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
          itemStyle: "text-align:center; padding-left: 20px; padding-right: 20px; height: 50px;width:80px"
        }),
        g: common_vendor.f(sortedJobLists.value, (item, index, i0) => {
          var _a2;
          return common_vendor.e({
            a: common_vendor.t(getServiceName(item.serviceid)),
            b: common_vendor.t((_a2 = serviceTypes.value.find((ite) => ite.id === item.type)) == null ? void 0 : _a2.name),
            c: item.type == 2
          }, item.type == 2 ? {
            d: common_vendor.t(item.servetime)
          } : {}, {
            e: item.state == 0
          }, item.state == 0 ? {} : {}, {
            f: item.state == 1 && item.type == 1
          }, item.state == 1 && item.type == 1 ? {} : {}, {
            g: item.state == 2
          }, item.state == 2 ? {} : {}, {
            h: item.state == 3
          }, item.state == 3 ? {} : {}, {
            i: item.state == 2
          }, item.state == 2 ? {
            j: common_vendor.t(item.price2)
          } : {}, {
            k: common_vendor.t(item.user_confirm == 1 ? "已完成" : item.state == 2 ? "待完成" : ""),
            l: common_vendor.t(item.place),
            m: common_vendor.t(timeDifference(item.addtime)),
            n: item.id || index,
            o: common_vendor.o(($event) => toOrderDetail(item.id), item.id || index)
          });
        }),
        h: !sortedJobLists.value.length
      }, !sortedJobLists.value.length ? {
        i: common_vendor.t((_a = list2.value[currentIndex.value]) == null ? void 0 : _a.name)
      } : {}, {
        j: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-9e99aef2"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/order/order.js.map
