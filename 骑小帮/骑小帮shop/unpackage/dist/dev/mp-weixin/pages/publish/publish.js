"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_job = require("../../service/sys/job.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
const service_sys_shop = require("../../service/sys/shop.js");
const utils_auth = require("../../utils/auth.js");
if (!Array) {
  const _easycom_cc_myTabbar2 = common_vendor.resolveComponent("cc-myTabbar");
  const _easycom_up_upload2 = common_vendor.resolveComponent("up-upload");
  (_easycom_cc_myTabbar2 + _easycom_up_upload2)();
}
const _easycom_cc_myTabbar = () => "../../uni_modules/cc-myTabbar/components/cc-myTabbar/cc-myTabbar.js";
const _easycom_up_upload = () => "../../uni_modules/uview-plus/components/u-upload/u-upload.js";
if (!Math) {
  (_easycom_cc_myTabbar + _easycom_up_upload)();
}
const _sfc_main = {
  __name: "publish",
  setup(__props) {
    common_vendor.onReady(() => {
      common_vendor.index.hideTabBar();
    });
    common_vendor.onShareAppMessage(() => {
      return {
        title: "骑小帮商家端",
        path: "/pages/publish/publish"
      };
    });
    common_vendor.onShareTimeline(() => {
      return {
        title: "骑小帮商家端"
      };
    });
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const userInfo = common_vendor.ref();
    const fileList = common_vendor.ref([]);
    const jobTypes = common_vendor.ref([]);
    const chooseJobText = common_vendor.ref("请选择招聘种类");
    const isSalarySelected = common_vendor.ref(false);
    const multiArray = common_vendor.ref([[], []]);
    const multiIndex = common_vendor.ref([0, 0]);
    const salaryRange = common_vendor.ref([]);
    const workStartTime = common_vendor.ref("");
    const workEndTime = common_vendor.ref("");
    const minKeyWords = common_vendor.ref();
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
      time: "请选择工作时段",
      phone: "",
      xl: "请选择学历",
      years: "请选择工作年限",
      pay: "",
      img: []
    });
    const selectedAddress = common_vendor.ref("");
    const education = common_vendor.ref(0);
    const educationOptions = common_vendor.ref(
      [
        { id: 1, name: "不限学历" },
        { id: 2, name: "高中及以上" },
        { id: 3, name: "大专及以上" },
        { id: 4, name: "本科及以上" },
        { id: 5, name: "硕士及以上" },
        { id: 6, name: "博士" }
      ]
    );
    const workExperience = common_vendor.ref(0);
    const workExperienceOptions = common_vendor.ref([
      { id: 0, name: "不限经验" },
      { id: 1, name: "1年以内" },
      { id: 2, name: "1-3年" },
      { id: 3, name: "3-5年" },
      { id: 4, name: "5-10年" },
      { id: 5, name: "10年以上" }
    ]);
    const updateWorkTimeRange = () => {
      if (!workStartTime.value || !workEndTime.value) {
        jobdetails.value.time = "请选择工作时段";
        return false;
      }
      if (workStartTime.value >= workEndTime.value) {
        jobdetails.value.time = "请选择工作时段";
        common_vendor.index.showToast({
          title: "结束时间必须晚于开始时间",
          icon: "none"
        });
        return false;
      }
      jobdetails.value.time = `${workStartTime.value} - ${workEndTime.value}`;
      return true;
    };
    const handleWorkStartTimeChange = (e) => {
      workStartTime.value = e.detail.value;
      updateWorkTimeRange();
    };
    const handleWorkEndTimeChange = (e) => {
      workEndTime.value = e.detail.value;
      updateWorkTimeRange();
    };
    const getkeyword = async () => {
      const res = await service_sys_shop.keyword();
      if (res.data.code == "200") {
        minKeyWords.value = res.data.data.split(",").map((word) => word.trim());
        common_vendor.index.__f__("log", "at pages/publish/publish.vue:227", minKeyWords.value);
      }
    };
    const getType = async () => {
      const res = await service_sys_job.jobtypelist({
        uid: userInfo.value.id,
        identity: 2
      });
      jobTypes.value = res.data.data;
    };
    const handleJobTypesChange = (e) => {
      jobdetails.value.jobType = parseInt(e.detail.value);
      chooseJobText.value = jobTypes.value[jobdetails.value.jobType].name;
    };
    const handleEducationChange = (e) => {
      education.value = parseInt(e.detail.value);
      jobdetails.value.xl = educationOptions.value[education.value].name;
    };
    const handleWorkExperienceChange = (e) => {
      workExperience.value = parseInt(e.detail.value);
      jobdetails.value.years = workExperienceOptions.value[workExperience.value].name;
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
    const bindMultiPickerChange = (e) => {
      common_vendor.index.__f__("log", "at pages/publish/publish.vue:271", "picker发送选择改变，携带值为", e.detail.value);
      multiIndex.value = e.detail.value;
      isSalarySelected.value = true;
      jobdetails.value.pay = `${multiArray.value[0][multiIndex.value[0]]} - ${multiArray.value[1][multiIndex.value[1]]}`;
      common_vendor.index.__f__("log", "at pages/publish/publish.vue:276", "当前选择:", `${multiArray.value[0][multiIndex.value[0]]} - ${multiArray.value[1][multiIndex.value[1]]}`);
    };
    const bindMultiPickerColumnChange = (e) => {
      const { column, value } = e.detail;
      if (column === 0) {
        multiArray.value[1] = getSecondColumn(salaryRange.value[value]);
        multiIndex.value = [value, 0];
      }
    };
    const chooseaddress = () => {
      common_vendor.index.navigateTo({
        url: "/pages/index/chooseaddress"
      });
    };
    const listenLocationSelected = () => {
      common_vendor.index.$on("locationSelected", (data) => {
        common_vendor.index.__f__("log", "at pages/publish/publish.vue:297", "接收到的位置信息：", data);
        selectedAddress.value = data.address;
        jobdetails.value.city = selectedAddress.value.match(/^(.*?市)/)[0];
        jobdetails.value.place = selectedAddress.value.replace(jobdetails.value.city, "").trim();
        jobdetails.value.latitude = data.latitude;
        jobdetails.value.longitude = data.longitude;
      });
    };
    const deletePic = (event) => {
      fileList.value.splice(event.index, 1);
      jobdetails.value.img.splice(event.index, 1);
    };
    const afterRead = async (event) => {
      let lists = [].concat(event.file);
      fileList.value.length;
      lists.map((item) => {
        fileList.value.push({
          ...item,
          status: "uploading",
          message: "上传中"
        });
      });
      const uploadPromises = lists.map((list) => uploadFilePromise(list.url));
      const results = await Promise.all(uploadPromises);
      results.forEach((result, index) => {
        const fileIndex = fileList.value.length - lists.length + index;
        fileList.value[fileIndex] = {
          ...lists[index],
          status: "success",
          message: "",
          thumb: lists[index].url,
          url: `${config_config.baseimage}${result}`
        };
      });
    };
    const uploadFilePromise = (url) => {
      return new Promise((resolve, reject) => {
        common_vendor.index.uploadFile({
          url: `${config_config.base.req.mapUrl}upimg`,
          // 示例接口地址
          filePath: url,
          name: "img",
          formData: {
            uid: userInfo.value.id
          },
          success: (res) => {
            jobdetails.value.img.push(res.data);
            setTimeout(() => {
              resolve(res.data);
            }, 1e3);
          },
          fail: (err) => {
            reject(err);
          }
        });
      });
    };
    const initPageData = () => {
      jobdetails.value = {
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
        time: "请选择工作时段",
        phone: "",
        xl: "请选择学历",
        years: "请选择工作年限",
        pay: "",
        img: []
      };
      chooseJobText.value = "请选择招聘种类";
      fileList.value = [];
      education.value = 0;
      workExperience.value = 0;
      workStartTime.value = "";
      workEndTime.value = "";
      isSalarySelected.value = false;
      selectedAddress.value = "";
    };
    const containsSensitiveWords = (text, minKeyWords2) => {
      return minKeyWords2.some((word) => text.includes(word));
    };
    const creatJobSuccess = async () => {
      var _a;
      if (containsSensitiveWords(jobdetails.value.text, minKeyWords.value)) {
        common_vendor.index.showToast({
          title: "内容包含敏感词，请修改",
          icon: "none"
        });
        return;
      }
      if (containsSensitiveWords(jobdetails.value.title, minKeyWords.value)) {
        common_vendor.index.showToast({
          title: "标题包含敏感词，请修改",
          icon: "none"
        });
        return;
      }
      if (!(jobdetails.value.jobType + 1) || !jobdetails.value.city || !jobdetails.value.place || !jobdetails.value.title || !jobdetails.value.text || jobdetails.value.time === "请选择工作时段" || !jobdetails.value.phone || jobdetails.value.xl == "请选择学历" || jobdetails.value.years == "请选择工作年限" || !jobdetails.value.pay) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      if (!jobdetails.value.phone || !/^1[3-9]\d{9}$/.test(jobdetails.value.phone)) {
        common_vendor.index.showToast({
          title: "请输入有效的手机号",
          icon: "none"
        });
        return;
      }
      if (!jobdetails.value.img.length) {
        common_vendor.index.showToast({
          title: "请上传至少一张工作环境的图片",
          icon: "none"
        });
        return;
      }
      const res = await service_sys_job.jobPublish({
        uid: userInfo.value.id,
        identity: 2,
        job_type: (_a = jobTypes.value[jobdetails.value.jobType]) == null ? void 0 : _a.id,
        ...jobdetails.value
        // 展开 jobdetails 中的其他字段
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/publish/publish.vue:483", res);
        common_vendor.index.showToast({
          title: "发布工作成功",
          icon: "success"
        });
        setTimeout(() => {
          initPageData();
        }, 1500);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "添加工作失败，请重试",
          icon: "none"
        });
      }
    };
    common_vendor.onMounted(async () => {
      const isLogin = await utils_auth.requireLogin();
      if (!isLogin) {
        common_vendor.index.navigateBack();
        return;
      }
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
          common_vendor.index.__f__("warn", "at pages/publish/publish.vue:519", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/publish/publish.vue:522", "初始化失败:", error);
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
        b: common_vendor.unref(whiteHeight) + "px",
        c: common_vendor.t(chooseJobText.value),
        d: chooseJobText.value === "请选择招聘种类" ? "#999" : "#333",
        e: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        f: jobdetails.value.jobType,
        g: jobTypes.value,
        h: common_vendor.o(handleJobTypesChange),
        i: common_vendor.t(selectedAddress.value ? selectedAddress.value : "请选择工作地址"),
        j: selectedAddress.value ? "#333" : "#999",
        k: !selectedAddress.value
      }, !selectedAddress.value ? {
        l: `${common_vendor.unref(config_config.baseimg)}/more.png`
      } : {}, {
        m: common_vendor.o(chooseaddress),
        n: jobdetails.value.title,
        o: common_vendor.o(($event) => jobdetails.value.title = $event.detail.value),
        p: jobdetails.value.text,
        q: common_vendor.o(($event) => jobdetails.value.text = $event.detail.value),
        r: common_vendor.t(workStartTime.value || "开始时间"),
        s: !workStartTime.value ? 1 : "",
        t: workStartTime.value,
        v: common_vendor.o(handleWorkStartTimeChange),
        w: common_vendor.t(workEndTime.value || "结束时间"),
        x: !workEndTime.value ? 1 : "",
        y: workEndTime.value,
        z: common_vendor.o(handleWorkEndTimeChange),
        A: jobdetails.value.phone,
        B: common_vendor.o(common_vendor.m(($event) => jobdetails.value.phone = $event.detail.value, {
          trim: true
        })),
        C: common_vendor.t(jobdetails.value.xl),
        D: jobdetails.value.xl === "请选择学历" ? "#999" : "#000",
        E: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        F: education.value,
        G: educationOptions.value,
        H: common_vendor.o(handleEducationChange),
        I: common_vendor.t(jobdetails.value.years),
        J: jobdetails.value.years === "请选择工作年限" ? "#999" : "#000",
        K: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        L: workExperience.value,
        M: workExperienceOptions.value,
        N: common_vendor.o(handleWorkExperienceChange),
        O: common_vendor.t(isSalarySelected.value ? jobdetails.value.pay : "请选择工资范围"),
        P: isSalarySelected.value ? "#333" : "#999",
        Q: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        R: common_vendor.o(bindMultiPickerChange),
        S: common_vendor.o(bindMultiPickerColumnChange),
        T: multiIndex.value,
        U: multiArray.value,
        V: common_vendor.o(afterRead),
        W: common_vendor.o(deletePic),
        X: common_vendor.p({
          width: "83",
          height: "83",
          fileList: fileList.value,
          name: "1",
          multiple: true,
          maxCount: 6,
          previewImage: true,
          uploadIcon: "plus"
        }),
        Y: common_vendor.o(creatJobSuccess),
        Z: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-bfce3555"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/publish/publish.js.map
