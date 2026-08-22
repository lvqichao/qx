"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_service = require("../../service/sys/service.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const _sfc_main = {
  __name: "helped",
  setup(__props) {
    const userInfo = common_vendor.ref();
    let longitude = common_vendor.ref(34.7085);
    let latitude = common_vendor.ref(113.6459);
    common_vendor.ref(null);
    let showCompass = common_vendor.ref(true);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    common_vendor.ref();
    const currentOrder = common_vendor.ref({});
    const serviceTypes = common_vendor.ref([{ id: 1, name: "道路救援" }, { id: 2, name: "预约上门" }]);
    common_vendor.ref("1540f45fa8f53adf0de36326b03d9641");
    let markers = common_vendor.ref([{
      id: 1,
      latitude: 113.6459,
      longitude: 34.7085
      // iconPath:`${baseimg}/biaodian2.png`, // 必须设置图标路径
      // with:20,
      // height:30
    }]);
    function findClosestByTime(list, timeKey = "addtime") {
      const now = Date.now();
      common_vendor.index.__f__("log", "at pages/help/helped.vue:134", list);
      const validList = list.filter((item) => item["addtime"]);
      const closestItem = validList.reduce((closest, current) => {
        const currentTime = new Date(current["addtime"].replace(/-/g, "/").replace("T", " ").split(".")[0]).getTime();
        const closestTime = closest ? new Date(closest["addtime"].replace(/-/g, "/").replace("T", " ").split(".")[0]).getTime() : Infinity;
        const currentDiff = Math.abs(currentTime - now);
        const closestDiff = Math.abs(closestTime - now);
        return currentDiff < closestDiff ? current : closest;
      }, null);
      return closestItem;
    }
    const orderLists = async () => {
      const res = await service_sys_service.ownOrder({
        userid: userInfo.value.id,
        identity: 1
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/help/helped.vue:176", "发布过的服务订单", res);
        const orderlists = res.data.data;
        currentOrder.value = findClosestByTime(orderlists, "addtime");
        common_vendor.index.__f__("log", "at pages/help/helped.vue:179", "currentOrder", currentOrder.value);
      }
    };
    const goback = () => {
      common_vendor.index.__f__("log", "at pages/help/helped.vue:183", "1");
      common_vendor.index.switchTab({
        url: "/pages/help/index"
      });
    };
    common_vendor.onLoad((options) => {
      markers.value = JSON.parse(decodeURIComponent(options.markers))._value;
      latitude.value = markers.value[0].latitude;
      longitude.value = markers.value[0].longitude;
      common_vendor.index.__f__("log", "at pages/help/helped.vue:250", markers.value[0].latitude, markers.value[0].longitude);
      common_vendor.index.__f__("log", "at pages/help/helped.vue:251", options, markers.value, latitude.value, longitude.value);
    });
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          orderLists();
        } else {
          common_vendor.index.__f__("warn", "at pages/help/helped.vue:267", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/help/helped.vue:270", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b;
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        c: common_vendor.o(goback),
        d: common_vendor.unref(titleHeight) + "px",
        e: common_vendor.unref(longitude),
        f: common_vendor.unref(latitude),
        g: common_vendor.unref(markers),
        h: common_vendor.unref(showCompass),
        i: `${common_vendor.unref(config_config.baseimg)}/lingdang.png`,
        j: currentOrder.value.state == 0
      }, currentOrder.value.state == 0 ? {
        k: common_vendor.t((_a = currentOrder.value) == null ? void 0 : _a.text),
        l: common_vendor.t((_b = serviceTypes.value.find((item) => {
          var _a2;
          return item.id === ((_a2 = currentOrder.value) == null ? void 0 : _a2.type);
        })) == null ? void 0 : _b.name)
      } : {}, {
        m: currentOrder.value.state == 1
      }, currentOrder.value.state == 1 ? {} : {}, {
        n: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-e83d9ab9"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/help/helped.js.map
