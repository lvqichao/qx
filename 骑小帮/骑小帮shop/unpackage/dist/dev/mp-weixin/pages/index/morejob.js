"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_job = require("../../service/sys/job.js");
const _sfc_main = {
  __name: "morejob",
  setup(__props) {
    const addId = common_vendor.ref();
    const identity = common_vendor.ref();
    const jobTypes = common_vendor.ref([]);
    common_vendor.ref(null);
    let zhiwei = common_vendor.ref([]);
    const getJobMylist = async () => {
      const res = await service_sys_job.jobMyList({
        uid: addId.value,
        identity: identity.value
        //1普通用户2商户
      });
      common_vendor.index.__f__("log", "at pages/index/morejob.vue:39", "jobMyList", res);
      if (res.data.code === "200") {
        zhiwei.value = res.data.data;
      }
    };
    const getType = async () => {
      const res = await service_sys_job.jobtypelist({
        uid: addId.value,
        identity: 1
      });
      const jobTypesUser = res.data.data;
      const resShang = await service_sys_job.jobtypelist({
        uid: addId.value,
        identity: 2
      });
      const jobTypesShang = resShang.data.data;
      jobTypes.value = [...jobTypesUser, ...jobTypesShang].reduce((acc, current) => {
        if (!acc.some((item) => item.id === current.id)) {
          acc.push(current);
        }
        return acc;
      }, []);
    };
    const getJobTypeName = (jobTypeId) => {
      const jobType = jobTypes.value.find((job) => job.id === jobTypeId);
      return jobType ? jobType.name : "";
    };
    const toZhaopinDetails = (id) => {
      common_vendor.index.navigateTo({
        url: `/pages/my/publish/zhaopindetails?jobid=${id}`
      });
    };
    common_vendor.onLoad((options) => {
      common_vendor.index.__f__("log", "at pages/index/morejob.vue:76", options);
      addId.value = options.addId;
      identity.value = options.identity;
      getJobMylist();
      getType();
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(common_vendor.unref(zhiwei), (item, index, i0) => {
          return {
            a: common_vendor.t(getJobTypeName(item.job_type)),
            b: common_vendor.t(item.pay),
            c: common_vendor.t(item.city),
            d: common_vendor.t(item.place),
            e: common_vendor.t(item.years),
            f: common_vendor.t(item.xl),
            g: index,
            h: common_vendor.o(($event) => toZhaopinDetails(item.id), index)
          };
        }),
        b: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-63ee6c3f"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/morejob.js.map
