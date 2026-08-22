"use strict";
const common_vendor = require("../../../common/vendor.js");
const service_sys_job = require("../../../service/sys/job.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const _sfc_main = {
  __name: "zhaopublish",
  setup(__props) {
    const myJobLists = common_vendor.ref([]);
    const loading = common_vendor.ref(true);
    const userInfo = common_vendor.ref();
    const jobTypes = common_vendor.ref([]);
    common_vendor.ref();
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const getJobMylist = async () => {
      const res = await service_sys_job.jobMyList({
        uid: userInfo.value.id,
        identity: userInfo.value.identity
        // 1普通用户 2商户
      });
      if (res.data.code === "200") {
        myJobLists.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/my/publish/zhaopublish.vue:63", myJobLists.value);
      }
      loading.value = false;
    };
    const changeTime = (timeStr) => {
      if (!timeStr || typeof timeStr !== "string") {
        common_vendor.index.__f__("error", "at pages/my/publish/zhaopublish.vue:69", "Invalid input: timeStr must be a valid string");
        return "";
      }
      return timeStr.replace(/-/g, "/").replace("T", " ").split(".")[0];
    };
    const sortedJobLists = common_vendor.computed(() => {
      return myJobLists.value.slice().sort((a, b) => {
        const timeA = a.updatetime ? changeTime(a.updatetime) : changeTime(a.addtime);
        const timeB = b.updatetime ? changeTime(b.updatetime) : changeTime(b.addtime);
        const dateA = new Date(timeA).getTime();
        const dateB = new Date(timeB).getTime();
        return dateB - dateA;
      });
    });
    const getType = async () => {
      const res = await service_sys_job.jobtypelist({
        uid: userInfo.value.id,
        identity: userInfo.value.identity
      });
      common_vendor.index.__f__("log", "at pages/my/publish/zhaopublish.vue:91", "jobtypes", res);
      jobTypes.value = res.data.data;
    };
    const toPublish = () => {
      common_vendor.index.navigateTo({
        url: "/pages/my/publish/addjoblist"
      });
    };
    const toZhaopinDetails = (id) => {
      common_vendor.index.navigateTo({
        url: `/pages/my/publish/zhaopindetails?jobid=${id}&isEdit=true`
      });
    };
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          getJobMylist();
          getType();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/publish/zhaopublish.vue:118", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/publish/zhaopublish.vue:121", "初始化失败:", error);
      }
    });
    const goback = () => {
      common_vendor.index.redirectTo({
        url: "/pages/my/publish/index"
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: common_vendor.unref(titleHeight) + "px",
        e: !loading.value && sortedJobLists.value.length === 0
      }, !loading.value && sortedJobLists.value.length === 0 ? {} : {}, {
        f: common_vendor.f(sortedJobLists.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item.title),
            b: common_vendor.t(item.pay),
            c: common_vendor.t(item.text),
            d: common_vendor.t(item.xl),
            e: common_vendor.t(item.years),
            f: common_vendor.t(item.time),
            g: common_vendor.t(item.city),
            h: common_vendor.t(item.place),
            i: common_vendor.t(item.addtime),
            j: index,
            k: common_vendor.o(($event) => toZhaopinDetails(item.id), index)
          };
        }),
        g: common_vendor.o(toPublish),
        h: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-914c29de"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/publish/zhaopublish.js.map
