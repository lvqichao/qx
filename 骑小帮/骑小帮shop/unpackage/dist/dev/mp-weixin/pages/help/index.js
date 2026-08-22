"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_service = require("../../service/sys/service.js");
const service_sys_shop = require("../../service/sys/shop.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
const utils_auth = require("../../utils/auth.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const qiangLists = common_vendor.ref([]);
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
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const getQiangList = async () => {
      const res = await service_sys_service.listOne({
        shopid: userInfo.value.id
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/help/index.vue:63", "抢单列表", res);
        qiangLists.value = res.data.data;
      }
    };
    const changeTime = (timeStr) => {
      if (!timeStr || typeof timeStr !== "string") {
        common_vendor.index.__f__("error", "at pages/help/index.vue:69", "Invalid input: timeStr must be a valid string");
        return "";
      }
      return timeStr.replace(/-/g, "/").replace("T", " ").split(".")[0];
    };
    const sortedJobLists = common_vendor.computed(() => {
      const listArray = Object.values(qiangLists.value);
      return listArray.slice().sort((a, b) => {
        const timeA = changeTime(a.addtime);
        const timeB = changeTime(b.addtime);
        const dateA = new Date(timeA).getTime();
        const dateB = new Date(timeB).getTime();
        return dateB - dateA;
      });
    });
    const shopServices = async () => {
      var _a;
      const [svc, rescue] = await Promise.all([
        service_sys_shop.shopService({}),
        service_sys_shop.rescueList({}).catch(() => null)
      ]);
      if (svc && svc.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/help/index.vue:96", "服务项目列表", svc);
        services.value = svc.data.data;
      }
      const list = [];
      (((_a = rescue == null ? void 0 : rescue.data) == null ? void 0 : _a.data) || []).forEach((c) => {
        (c.items || []).forEach((i) => list.push({ id: i.id, name: i.name }));
      });
      rescueItems.value = list;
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
    const toJieDan = (orderid) => {
      common_vendor.index.__f__("log", "at pages/help/index.vue:131", orderid);
      common_vendor.index.navigateTo({
        url: `/pages/my/jieorder/orderdetail?orderid=${orderid}&from=qiang`
      });
    };
    const goback = () => {
      common_vendor.index.switchTab({
        url: "/pages/help/helped"
      });
    };
    common_vendor.onMounted(async () => {
      const isLogin = await utils_auth.requireLogin();
      if (!isLogin) {
        common_vendor.index.navigateBack();
        return;
      }
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        common_vendor.index.__f__("log", "at pages/help/index.vue:155", "用户信息", userInfo.value);
        if (userInfo.value) {
          getQiangList();
          shopServices();
        } else {
          common_vendor.index.__f__("warn", "at pages/help/index.vue:160", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/help/index.vue:163", "初始化失败:", error);
      }
    });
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
        e: common_vendor.f(sortedJobLists.value, (item, index, i0) => {
          var _a;
          return {
            a: common_vendor.t(item.text),
            b: common_vendor.t((_a = serviceTypes.value.find((ite) => ite.id === item.type)) == null ? void 0 : _a.name),
            c: common_vendor.t(getServiceName(item.serviceid)),
            d: common_vendor.t(item.place),
            e: common_vendor.t(timeDifference(item.addtime)),
            f: index,
            g: common_vendor.o(($event) => toJieDan(item.id), index)
          };
        }),
        f: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-e6af2099"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/help/index.js.map
