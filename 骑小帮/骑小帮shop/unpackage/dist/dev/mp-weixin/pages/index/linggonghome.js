"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_job = require("../../service/sys/job.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
if (!Array) {
  const _easycom_up_tabs2 = common_vendor.resolveComponent("up-tabs");
  _easycom_up_tabs2();
}
const _easycom_up_tabs = () => "../../uni_modules/uview-plus/components/u-tabs/u-tabs.js";
if (!Math) {
  _easycom_up_tabs();
}
const _sfc_main = {
  __name: "linggonghome",
  setup(__props) {
    const jobLists = common_vendor.ref([]);
    const userInfo = common_vendor.ref();
    const jobTypes = common_vendor.ref([]);
    const jobTypesUser = common_vendor.ref([]);
    common_vendor.ref([]);
    common_vendor.ref();
    const currentIndex = common_vendor.ref(0);
    const list2 = common_vendor.ref();
    navbar_customNavBar.customNavBar();
    const getJobList = async () => {
      const res = await service_sys_job.jobList({});
      if (res.data.code == "200") {
        jobLists.value = res.data.data;
      }
    };
    common_vendor.watch(jobTypes, (newVal) => {
      list2.value = [
        { name: "全部" },
        ...newVal.map((job) => ({
          name: job.name
        }))
      ];
    }, { immediate: true });
    const changeTime = (timeStr) => {
      if (!timeStr || typeof timeStr !== "string") {
        return "";
      }
      return (timeStr == null ? void 0 : timeStr.replace(/-/g, "/").replace("T", " ").split(".")[0]) || "";
    };
    const sortedJobLists = common_vendor.computed(() => {
      return jobLists.value.slice().sort((a, b) => {
        const timeA = a.updatetime ? a.updatetime : a.addtime;
        const timeB = b.updatetime ? b.updatetime : b.addtime;
        const dateA = new Date(changeTime(timeA)).getTime();
        const dateB = new Date(changeTime(timeB)).getTime();
        return dateB - dateA;
      });
    });
    const filteredJobLists = common_vendor.computed(() => {
      var _a;
      if (currentIndex.value === 0)
        return sortedJobLists.value;
      const selectedJobTypeId = (_a = jobTypes.value[currentIndex.value - 1]) == null ? void 0 : _a.id;
      return sortedJobLists.value.filter(
        (item) => item.job_type === selectedJobTypeId
      );
    });
    const changeNav = (e) => {
      currentIndex.value = e.index;
    };
    const getType = async () => {
      const res = await service_sys_job.jobtypelist({
        uid: userInfo.value.id,
        identity: 1
      });
      jobTypesUser.value = res.data.data;
      const resShang = await service_sys_job.jobtypelist({
        uid: userInfo.value.id,
        identity: 2
      });
      jobTypesUser.value = resShang.data.data;
      const merged = [...jobTypesUser.value, ...jobTypesUser.value].reduce((acc, current) => {
        if (!acc.some((item) => item.id === current.id)) {
          acc.push(current);
        }
        return acc;
      }, []);
      jobTypes.value = merged;
    };
    const toZhaopinDetails = (id) => {
      common_vendor.index.navigateTo({
        url: `/pages/my/publish/zhaopindetails?jobid=${id}`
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
          getJobList();
          getType();
        } else {
          common_vendor.index.__f__("warn", "at pages/index/linggonghome.vue:170", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/linggonghome.vue:173", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(changeNav),
        b: common_vendor.p({
          list: list2.value,
          lineWidth: "0",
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
          itemStyle: "text-align:center; padding-left: 15px; padding-right: 15px; height: 50px"
        }),
        c: common_vendor.f(filteredJobLists.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item.title),
            b: common_vendor.t(item.pay),
            c: common_vendor.t(item.text),
            d: common_vendor.t(item.xl),
            e: common_vendor.t(item.years),
            f: common_vendor.t(item.time),
            g: common_vendor.t(item.city),
            h: common_vendor.t(item.place),
            i: common_vendor.t((item == null ? void 0 : item.updatetime) ? item.updatetime : item.addtime),
            j: index,
            k: common_vendor.o(($event) => toZhaopinDetails(item.id), index)
          };
        }),
        d: `calc(100vh-50px)`,
        e: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-ed83a386"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/linggonghome.js.map
