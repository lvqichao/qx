"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_shop = require("../../../service/sys/shop.js");
const service_sys_job = require("../../../service/sys/job.js");
const utils_authGuard = require("../../../utils/authGuard.js");
if (!Array) {
  const _easycom_up_datetime_picker2 = common_vendor.resolveComponent("up-datetime-picker");
  const _easycom_up_upload2 = common_vendor.resolveComponent("up-upload");
  (_easycom_up_datetime_picker2 + _easycom_up_upload2)();
}
const _easycom_up_datetime_picker = () => "../../../uni_modules/uview-plus/components/u-datetime-picker/u-datetime-picker.js";
const _easycom_up_upload = () => "../../../uni_modules/uview-plus/components/u-upload/u-upload.js";
if (!Math) {
  (_easycom_up_datetime_picker + _easycom_up_upload)();
}
const _sfc_main = {
  __name: "addjoblist",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const jobTypes = common_vendor.ref([]);
    const chooseJobText = common_vendor.ref("请选择招聘种类");
    const fileList = common_vendor.ref([]);
    const isEdit = common_vendor.ref(false);
    const jobid = common_vendor.ref();
    const selectedAddress = common_vendor.ref("");
    const isSalarySelected = common_vendor.ref(false);
    const multiArray = common_vendor.ref([[], []]);
    const multiIndex = common_vendor.ref([0, 0]);
    const salaryRange = common_vendor.ref([]);
    const show = common_vendor.ref(false);
    const nowTime = common_vendor.ref((/* @__PURE__ */ new Date()).getTime());
    const minKeyWords = common_vendor.ref();
    const daogangTime = common_vendor.ref(nowTime.value);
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
    const education = common_vendor.ref(0);
    common_vendor.ref("请选择学历");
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
    common_vendor.ref("请选择工作年限");
    const workExperienceOptions = common_vendor.ref([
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
        common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:195", minKeyWords.value);
      }
    };
    const getType = async () => {
      const res = await service_sys_job.jobtypelist({
        uid: userInfo.value.id,
        identity: userInfo.value.identity
      });
      common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:204", "工作类型", res);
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
      common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:240", "picker发送选择改变，携带值为", e.detail.value);
      multiIndex.value = e.detail.value;
      isSalarySelected.value = true;
      jobdetails.value.pay = `${multiArray.value[0][multiIndex.value[0]]} - ${multiArray.value[1][multiIndex.value[1]]}`;
      common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:245", "当前选择:", `${multiArray.value[0][multiIndex.value[0]]} - ${multiArray.value[1][multiIndex.value[1]]}`);
    };
    const bindMultiPickerColumnChange = (e) => {
      const { column, value } = e.detail;
      if (column === 0) {
        multiArray.value[1] = getSecondColumn(salaryRange.value[value]);
        multiIndex.value = [value, 0];
      }
    };
    const chooseDaogangTime = () => {
      show.value = true;
    };
    const closeTime = () => {
      show.value = false;
    };
    const confirmTime = (e) => {
      common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:265", e);
      jobdetails.value.time = formatDateTime(e.value);
      common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:267", jobdetails.value.time);
      show.value = false;
    };
    const cancelTime = () => {
      show.value = false;
    };
    function formatDateTime(timestamp) {
      const date = new Date(timestamp);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
    }
    const chooseaddress = async () => {
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      userInfo.value = utils_authGuard.getStoredUserInfo();
      common_vendor.index.navigateTo({
        url: "/pages/publish/chooseaddress"
      });
    };
    const listenLocationSelected = () => {
      common_vendor.index.$on("locationSelected", (data) => {
        common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:288", "接收到的位置信息：", data);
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
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      userInfo.value = utils_authGuard.getStoredUserInfo();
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
    const containsSensitiveWords = (text, minKeyWords2) => {
      return minKeyWords2.some((word) => text.includes(word));
    };
    const creatJobSuccess = async () => {
      var _a;
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      userInfo.value = utils_authGuard.getStoredUserInfo();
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
      if (!(jobdetails.value.jobType + 1) || !jobdetails.value.city || !jobdetails.value.place || !jobdetails.value.title || !jobdetails.value.text || !jobdetails.value.time || !jobdetails.value.phone || jobdetails.value.xl == "请选择学历" || jobdetails.value.years == "请选择工作年限" || !jobdetails.value.pay) {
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
        identity: userInfo.value.identity,
        job_type: (_a = jobTypes.value[jobdetails.value.jobType]) == null ? void 0 : _a.id,
        ...jobdetails.value
        // 展开 jobdetails 中的其他字段
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:419", res);
        common_vendor.index.showToast({
          title: "发布工作成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: "/pages/my/publish/zhaopublish"
          });
        }, 1e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "添加工作失败，请重试",
          icon: "none"
        });
      }
    };
    function setInitialSelection(rangeStr) {
      const [start, end] = rangeStr.split("-").map((v) => v.trim());
      common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:439", start, end);
      const startIndex = multiArray.value[0].indexOf(start);
      if (startIndex !== -1) {
        multiArray.value[1] = getSecondColumn(start);
        const endIndex = multiArray.value[1].indexOf(end);
        if (endIndex !== -1) {
          multiIndex.value = [startIndex, endIndex];
          common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:454", multiIndex.value);
        } else {
          common_vendor.index.__f__("error", "at pages/my/publish/addjoblist.vue:456", `未找到结束薪资 ${end}`);
        }
      } else {
        common_vendor.index.__f__("error", "at pages/my/publish/addjoblist.vue:459", `未找到起始薪资 ${start}`);
      }
    }
    const getJobInfo = async () => {
      common_vendor.index.createSelectorQuery().select(".chooseedu").boundingClientRect((rect) => {
        if (rect) {
          common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:468", "chooseEduElement:", rect);
          service_sys_job.jobInfo({
            jobid: jobid.value
          }).then((res) => {
            var _a;
            if (res.data.code === "200") {
              const jobInfo = res.data.data;
              chooseJobText.value = (_a = jobTypes.value.find((jobType) => jobType.id === jobInfo.job_type)) == null ? void 0 : _a.name;
              jobdetails.value.jobType = jobTypes.value.findIndex((jobType) => jobType.id === jobInfo.job_type);
              jobdetails.value.city = jobInfo.city;
              jobdetails.value.place = jobInfo.place;
              selectedAddress.value = `${jobInfo.city}${jobInfo.place}`;
              jobdetails.value.title = jobInfo.title;
              jobdetails.value.text = jobInfo.text;
              jobdetails.value.time = jobInfo.time;
              jobdetails.value.phone = jobInfo.phone;
              jobdetails.value.xl = jobInfo.xl;
              workExperience.value = educationOptions.value.findIndex((educationOption) => educationOption.name === jobInfo.xl);
              jobdetails.value.years = jobInfo.years;
              workExperience.value = workExperienceOptions.value.findIndex((workExperience2) => workExperience2.name === jobInfo.years);
              isSalarySelected.value = true;
              setInitialSelection(jobInfo.pay);
              jobdetails.value.pay = `${multiArray.value[0][multiIndex.value[0]]} - ${multiArray.value[1][multiIndex.value[1]]}`;
              const result = jobInfo.imgs.map((url) => {
                const parts = url.split("qxb");
                return "qxb" + parts[1];
              });
              jobdetails.value.img = result;
              fileList.value = jobInfo.imgs.map((item) => ({ url: item }));
            }
          });
        }
      }).exec();
    };
    const editJob = async () => {
      var _a;
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      userInfo.value = utils_authGuard.getStoredUserInfo();
      if (!(jobdetails.value.jobType + 1) || !jobdetails.value.city || !jobdetails.value.place || !jobdetails.value.title || !jobdetails.value.text || !jobdetails.value.time || !jobdetails.value.phone || jobdetails.value.xl == "请选择学历" || jobdetails.value.years == "请选择工作年限" || !jobdetails.value.pay) {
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
      const res = await service_sys_job.jobEdit({
        jobid: jobid.value,
        job_type: (_a = jobTypes.value[jobdetails.value.jobType]) == null ? void 0 : _a.id,
        ...jobdetails.value
        // 展开 jobdetails 中的其他字段
        // city:jobdetails.value.city,
        // place:jobdetails.value.place,
        // longitude:jobdetails.value.longitude, //经度
        // latitude:jobdetails.value.latitude,  //纬度
        // title:jobdetails.value.title,
        // text:jobdetails.value.text,
        // time:jobdetails.value.time,
        // phone:jobdetails.value.phone,
        // require:jobdetails.value.require,
        // pay:jobdetails.value.pay,
        // img:jobdetails.value.img,
      });
      common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:557", res);
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/publish/addjoblist.vue:559", res);
        common_vendor.index.showToast({
          title: "编辑招聘信息成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: "/pages/my/publish/zhaopublish"
          });
        }, 1e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "编辑招聘信息失败，请重试",
          icon: "none"
        });
      }
    };
    const delJob = async () => {
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      userInfo.value = utils_authGuard.getStoredUserInfo();
      const res = await service_sys_job.jobDelete({
        jobid: jobid.value
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "删除成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.redirectTo({
            url: "/pages/my/publish/zhaopublish"
          });
        }, 1e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "删除车辆失败，请重试",
          icon: "none"
        });
      }
    };
    common_vendor.onLoad((options) => {
      isEdit.value = options.isEdit === "true";
      jobid.value = options.jobid;
    });
    common_vendor.onMounted(async () => {
      generateSalaryRange();
      listenLocationSelected();
      getkeyword();
      if (!await utils_authGuard.ensureLoginAndCertified())
        return;
      userInfo.value = utils_authGuard.getStoredUserInfo();
      try {
        if (userInfo.value) {
          getType();
          if (isEdit.value) {
            common_vendor.nextTick$1(() => {
              getJobInfo();
            });
          }
        } else {
          common_vendor.index.__f__("warn", "at pages/my/publish/addjoblist.vue:621", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/publish/addjoblist.vue:624", "初始化失败:", error);
      }
    });
    common_vendor.onUnmounted(() => {
      removeListener();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.t(chooseJobText.value),
        b: chooseJobText.value === "请选择招聘种类" ? "#999" : "#333",
        c: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        d: jobdetails.value.jobType,
        e: jobTypes.value,
        f: common_vendor.o(handleJobTypesChange),
        g: common_vendor.t(selectedAddress.value ? selectedAddress.value : "请选择工作地址"),
        h: selectedAddress.value ? "#333" : "#999",
        i: !selectedAddress.value
      }, !selectedAddress.value ? {
        j: `${common_vendor.unref(config_config.baseimg)}/more.png`
      } : {}, {
        k: common_vendor.o(chooseaddress),
        l: jobdetails.value.title,
        m: common_vendor.o(common_vendor.m(($event) => jobdetails.value.title = $event.detail.value, {
          trim: true
        })),
        n: jobdetails.value.text,
        o: common_vendor.o(common_vendor.m(($event) => jobdetails.value.text = $event.detail.value, {
          trim: true
        })),
        p: common_vendor.o(closeTime),
        q: common_vendor.o(cancelTime),
        r: common_vendor.o(confirmTime),
        s: common_vendor.o(($event) => daogangTime.value = $event),
        t: common_vendor.p({
          show: show.value,
          minDate: nowTime.value,
          mode: "datetime",
          confirmColor: "#07c160",
          closeOnClickOverlay: true,
          modelValue: daogangTime.value
        }),
        v: common_vendor.t(jobdetails.value.time),
        w: jobdetails.value.time === "请选择到岗时间" ? "#999" : "#000",
        x: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        y: common_vendor.o(chooseDaogangTime),
        z: jobdetails.value.phone,
        A: common_vendor.o(common_vendor.m(($event) => jobdetails.value.phone = $event.detail.value, {
          trim: true
        })),
        B: common_vendor.t(jobdetails.value.xl),
        C: jobdetails.value.xl === "请选择学历" ? "#999" : "#000",
        D: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        E: education.value,
        F: educationOptions.value,
        G: common_vendor.o(handleEducationChange),
        H: common_vendor.t(jobdetails.value.years),
        I: jobdetails.value.years === "请选择工作年限" ? "#999" : "#000",
        J: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        K: workExperience.value,
        L: workExperienceOptions.value,
        M: common_vendor.o(handleWorkExperienceChange),
        N: common_vendor.t(isSalarySelected.value ? jobdetails.value.pay : "请选择工资范围"),
        O: isSalarySelected.value ? "#333" : "#999",
        P: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        Q: common_vendor.o(bindMultiPickerChange),
        R: common_vendor.o(bindMultiPickerColumnChange),
        S: multiIndex.value,
        T: multiArray.value,
        U: common_vendor.o(afterRead),
        V: common_vendor.o(deletePic),
        W: common_vendor.p({
          width: "83",
          height: "83",
          fileList: fileList.value,
          name: "1",
          multiple: true,
          maxCount: 6,
          previewImage: true,
          uploadIcon: "plus"
        }),
        X: isEdit.value
      }, isEdit.value ? {
        Y: common_vendor.o(editJob)
      } : {}, {
        Z: isEdit.value
      }, isEdit.value ? {
        aa: common_vendor.o(delJob)
      } : {}, {
        ab: !isEdit.value
      }, !isEdit.value ? {
        ac: common_vendor.o(creatJobSuccess)
      } : {}, {
        ad: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-9f8b3dc9"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/publish/addjoblist.js.map
