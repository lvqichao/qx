"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_job = require("../../service/sys/job.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
const service_sys_shop = require("../../service/sys/shop.js");
if (!Array) {
  const _easycom_cc_myTabbar2 = common_vendor.resolveComponent("cc-myTabbar");
  const _easycom_up_datetime_picker2 = common_vendor.resolveComponent("up-datetime-picker");
  const _easycom_up_upload2 = common_vendor.resolveComponent("up-upload");
  (_easycom_cc_myTabbar2 + _easycom_up_datetime_picker2 + _easycom_up_upload2)();
}
const _easycom_cc_myTabbar = () => "../../uni_modules/cc-myTabbar/components/cc-myTabbar/cc-myTabbar.js";
const _easycom_up_datetime_picker = () => "../../uni_modules/uview-plus/components/u-datetime-picker/u-datetime-picker.js";
const _easycom_up_upload = () => "../../uni_modules/uview-plus/components/u-upload/u-upload.js";
if (!Math) {
  (_easycom_cc_myTabbar + _easycom_up_datetime_picker + _easycom_up_upload)();
}
const _sfc_main = {
  __name: "publish",
  setup(__props) {
    common_vendor.onReady(() => {
      common_vendor.index.hideTabBar();
    });
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const userInfo = common_vendor.ref();
    common_vendor.ref([]);
    const jobTypes = common_vendor.ref([]);
    common_vendor.ref("请选择招聘种类");
    common_vendor.ref(false);
    const multiArray = common_vendor.ref([[], []]);
    common_vendor.ref([0, 0]);
    const salaryRange = common_vendor.ref([]);
    common_vendor.ref(false);
    const nowTime = common_vendor.ref((/* @__PURE__ */ new Date()).getTime());
    const minKeyWords = common_vendor.ref();
    common_vendor.ref(nowTime.value);
    const jobdetails = common_vendor.ref({
      jobType: 0,
      //jobTypes值的索引值
      city: "",
      place: "",
      longitude: "",
      //经度
      latitude: "",
      //纬度
      title: "",
      text: "",
      time: "请选择到岗时间",
      phone: "",
      xl: "请选择学历",
      years: "请选择工作年限",
      pay: "",
      img: []
    });
    const selectedAddress = common_vendor.ref("");
    common_vendor.ref(0);
    common_vendor.ref(
      [
        { id: 1, name: "不限学历" },
        { id: 2, name: "高中及以上" },
        { id: 3, name: "大专及以上" },
        { id: 4, name: "本科及以上" },
        { id: 5, name: "硕士及以上" },
        { id: 6, name: "博士" }
      ]
    );
    common_vendor.ref(0);
    common_vendor.ref([
      { id: 0, name: "不限经验" },
      { id: 1, name: "1年以内" },
      { id: 2, name: "1-3年" },
      { id: 3, name: "3-5年" },
      { id: 4, name: "5-10年" },
      { id: 5, name: "10年以上" }
    ]);
    const getkeyword = async () => {
      const res = await service_sys_shop.keyword();
      if (res.data.code == "200") {
        minKeyWords.value = res.data.data.split(",").map((word) => word.trim());
        common_vendor.index.__f__("log", "at pages/publish/publish.vue:221", minKeyWords.value);
      }
    };
    const getType = async () => {
      const res = await service_sys_job.jobtypelist({
        uid: userInfo.value.id,
        identity: 1
      });
      jobTypes.value = res.data.data;
    };
    const generateSalaryRange = () => {
      const start = 2;
      const end = 20;
      for (let i = start; i <= end; i++) {
        salaryRange.value.push(`${i}k`);
      }
      multiArray.value = [salaryRange.value, getSecondColumn(salaryRange.value[0])];
    };
    const getSecondColumn = (firstValue) => {
      const firstIndex = salaryRange.value.indexOf(firstValue);
      return salaryRange.value.slice(firstIndex + 1);
    };
    const listenLocationSelected = () => {
      common_vendor.index.$on("locationSelected", (data) => {
        common_vendor.index.__f__("log", "at pages/publish/publish.vue:300", "接收到的位置信息：", data);
        selectedAddress.value = data.address;
        jobdetails.value.city = selectedAddress.value.match(/^(.*?市)/)[0];
        jobdetails.value.place = selectedAddress.value.replace(jobdetails.value.city, "").trim();
        jobdetails.value.latitude = data.latitude;
        jobdetails.value.longitude = data.longitude;
      });
    };
    common_vendor.onShareAppMessage(() => {
      return {
        title: "骑小帮出行",
        path: "/pages/publish/publish"
      };
    });
    common_vendor.onShareTimeline(() => {
      return {
        title: "骑小帮出行"
      };
    });
    common_vendor.onMounted(() => {
      generateSalaryRange();
      listenLocationSelected();
      getkeyword();
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          getType();
        } else {
          common_vendor.index.__f__("warn", "at pages/publish/publish.vue:524", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/publish/publish.vue:527", "初始化失败:", error);
      }
    });
    common_vendor.onUnmounted(() => {
      removeListener();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.p({
          tabBarShow: 1
        }),
        b: common_vendor.unref(whiteHeight) + "px"
      }, {}, {
        aa: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-bfce3555"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/publish/publish.js.map
