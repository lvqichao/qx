"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_job = require("../../service/sys/job.js");
const service_sys_user = require("../../service/sys/user.js");
if (!Array) {
  const _easycom_u_tabs2 = common_vendor.resolveComponent("u-tabs");
  const _easycom_u_icon2 = common_vendor.resolveComponent("u-icon");
  (_easycom_u_tabs2 + _easycom_u_icon2)();
}
const _easycom_u_tabs = () => "../../uni_modules/uview-plus/components/u-tabs/u-tabs.js";
const _easycom_u_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  (_easycom_u_tabs + _easycom_u_icon)();
}
const _sfc_main = {
  __name: "zhaopinlist",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const applylists = common_vendor.ref([]);
    const applicantMap = common_vendor.ref({});
    const jobDetailsMap = common_vendor.ref({});
    const currentIndex = common_vendor.ref(0);
    const loading = common_vendor.ref(false);
    const getFirstValue = (item, keys, fallback = "") => {
      for (const key of keys) {
        const value = item == null ? void 0 : item[key];
        if (value !== void 0 && value !== null && value !== "")
          return value;
      }
      return fallback;
    };
    const getApplyId = (item) => getFirstValue(item, ["id", "applyid", "apply_id"]);
    const getUserId = (item) => getFirstValue(item, ["uid", "userid", "user_id", "add_id"]);
    const getJobId = (item) => getFirstValue(item, ["jobid", "job_id", "zhaopinid"]);
    const isReadApply = (item) => {
      const value = getFirstValue(item, ["is_read", "isread", "read", "read_status", "status"]);
      return value === 1 || value === "1" || value === true || value === "已读";
    };
    const normalizeApplyItem = (item) => {
      const uid = getUserId(item);
      const jobid = getJobId(item);
      const user = applicantMap.value[uid] || {};
      const job = jobDetailsMap.value[jobid] || {};
      const jobTitle = getFirstValue(item, ["job_title", "jobTitle", "title"]) || getFirstValue(job, ["title", "name"], "加载中...");
      const salary = getFirstValue(job, ["pay", "salary", "money"], "");
      const publisherName = getFirstValue(job, ["publisher_name", "company", "shop_name"], "") || getFirstValue(user, ["nickname", "name", "username"], "");
      const phone = getFirstValue(job, ["phone", "mobile", "tel", "contact_phone"], "") || getFirstValue(item, ["account_phone", "phone", "mobile", "tel"]) || getFirstValue(user, ["account_phone", "phone", "mobile", "tel"]);
      return {
        raw: item,
        applyKey: getApplyId(item) || `${uid || "user"}-${jobid || "job"}-${item.addtime || Math.random()}`,
        jobTitle,
        salary,
        publisherName,
        phone,
        addtime: getFirstValue(item, ["addtime", "create_time", "created_at"]),
        isRead: isReadApply(item)
      };
    };
    const readlist = common_vendor.computed(() => applylists.value.filter(isReadApply));
    const displayApplylists = common_vendor.computed(() => {
      const source = currentIndex.value === 1 ? readlist.value : applylists.value;
      return source.map(normalizeApplyItem);
    });
    const list2 = common_vendor.computed(() => [
      { name: "全部消息", badge: { value: applylists.value.length } },
      { name: "已读消息", badge: { value: readlist.value.length } }
    ]);
    const changeNav = (e) => {
      currentIndex.value = e.index;
    };
    const getuserInformation = async (uid) => {
      if (!uid)
        return null;
      const res = await service_sys_user.getuserInfo({ uid });
      if (res.data.code == "200") {
        return res.data.data;
      }
      return null;
    };
    const getzhaopinDetails = async (jobid) => {
      if (!jobid)
        return null;
      const res = await service_sys_job.jobInfo({ jobid });
      if (res.data.code == "200") {
        return res.data.data;
      }
      return null;
    };
    const loadApplicants = async (list) => {
      const ids = [...new Set(list.map(getUserId).filter(Boolean))];
      const entries = await Promise.all(ids.map(async (uid) => [uid, await getuserInformation(uid)]));
      applicantMap.value = entries.reduce((map, [uid, user]) => {
        if (user)
          map[uid] = user;
        return map;
      }, {});
    };
    const loadJobs = async (list) => {
      const ids = [...new Set(list.map(getJobId).filter(Boolean))];
      const entries = await Promise.all(ids.map(async (jobid) => [jobid, await getzhaopinDetails(jobid)]));
      jobDetailsMap.value = entries.reduce((map, [jobid, job]) => {
        if (job)
          map[jobid] = job;
        return map;
      }, {});
    };
    const getapplylist = async () => {
      var _a;
      if (!((_a = userInfo.value) == null ? void 0 : _a.id) || loading.value)
        return;
      loading.value = true;
      try {
        const res = await service_sys_job.applylist({
          uid: userInfo.value.id,
          identity: 1
        });
        if (res.data.code == "200") {
          const list = Array.isArray(res.data.data) ? res.data.data : [];
          applylists.value = list;
          await Promise.all([loadApplicants(list), loadJobs(list)]);
        }
      } finally {
        loading.value = false;
      }
    };
    const readPayload = (item) => ({
      id: getApplyId(item),
      applyid: getApplyId(item) || getUserId(item),
      uid: getUserId(item) || item.add_id,
      identity: item.add_identity || item.identity
    });
    const toZhaopinDetails = async (item) => {
      if (!isReadApply(item)) {
        const res = await service_sys_job.applyRead(readPayload(item));
        if (res.data.code == "200") {
          await getapplylist();
        }
      }
      common_vendor.index.navigateTo({
        url: `/pages/my/publish/zhaopindetails?jobid=${getJobId(item)}`
      });
    };
    const deleteReadApply = async (item) => {
      if (!isReadApply(item))
        return;
      const applyId = getApplyId(item);
      if (!applyId) {
        common_vendor.index.showToast({ title: "缺少申请记录ID", icon: "none" });
        return;
      }
      const res = await service_sys_job.applyDelete({
        applyid: applyId
      });
      if (res.data.code == "200") {
        applylists.value = applylists.value.filter((apply) => getApplyId(apply) !== applyId);
        common_vendor.index.showToast({ title: "删除成功", icon: "success" });
        return;
      }
      common_vendor.index.showToast({ title: res.data.msg || "删除失败", icon: "none" });
    };
    const makePhone = (phone) => {
      if (!phone)
        return;
      common_vendor.index.makePhoneCall({
        phoneNumber: phone
      });
    };
    const initUserInfo = () => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        userInfo.value = userInfoStr ? JSON.parse(userInfoStr) : null;
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/zhaopinlist.vue:221", "初始化失败:", error);
        userInfo.value = null;
      }
    };
    common_vendor.onMounted(() => {
      initUserInfo();
    });
    common_vendor.onShow(() => {
      if (!userInfo.value)
        initUserInfo();
      getapplylist();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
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
        c: displayApplylists.value.length === 0
      }, displayApplylists.value.length === 0 ? {} : {}, {
        d: common_vendor.f(displayApplylists.value, (item, k0, i0) => {
          return common_vendor.e({
            a: common_vendor.t(item.jobTitle),
            b: item.salary
          }, item.salary ? {
            c: common_vendor.t(item.salary)
          } : {}, {
            d: item.publisherName
          }, item.publisherName ? {
            e: common_vendor.t(item.publisherName)
          } : {}, {
            f: common_vendor.t(item.phone || "暂无"),
            g: item.phone
          }, item.phone ? {
            h: "6823ac0e-1-" + i0,
            i: common_vendor.p({
              name: "phone",
              color: "#333",
              size: "24"
            })
          } : {}, {
            j: common_vendor.o(($event) => makePhone(item.phone), item.applyKey),
            k: common_vendor.t(item.addtime || "暂无"),
            l: common_vendor.t(item.isRead ? "已查看" : "待查看"),
            m: item.isRead
          }, item.isRead ? {
            n: common_vendor.o(($event) => deleteReadApply(item.raw), item.applyKey)
          } : {}, {
            o: item.applyKey,
            p: common_vendor.o(($event) => toZhaopinDetails(item.raw), item.applyKey)
          });
        }),
        e: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-6823ac0e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/zhaopinlist.js.map
