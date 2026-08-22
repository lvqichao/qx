"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_job = require("../../service/sys/job.js");
const service_sys_user = require("../../service/sys/user.js");
const utils_authGuard = require("../../utils/authGuard.js");
if (!Array) {
  const _easycom_up_tabs2 = common_vendor.resolveComponent("up-tabs");
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  (_easycom_up_tabs2 + _easycom_up_icon2)();
}
const _easycom_up_tabs = () => "../../uni_modules/uview-plus/components/u-tabs/u-tabs.js";
const _easycom_up_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  (_easycom_up_tabs + _easycom_up_icon)();
}
const _sfc_main = {
  __name: "zhaopinlist",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const applylists = common_vendor.ref([]);
    const readlist = common_vendor.ref([]);
    const jobDetailsMap = common_vendor.ref({});
    const allApplicants = common_vendor.ref([]);
    const currentIndex = common_vendor.ref(0);
    const list2 = common_vendor.ref([
      { name: "全部消息", badge: { value: common_vendor.computed(() => applylists.value.length) } },
      { name: "已读消息", badge: { value: common_vendor.computed(() => readlist.value.length) } }
    ]);
    const changeNav = (e) => {
      currentIndex.value = e.index;
    };
    const getapplylist = async () => {
      const res = await service_sys_job.applylist({
        uid: userInfo.value.id,
        identity: 1
      });
      if (res.data.code == "200") {
        applylists.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/my/zhaopinlist.vue:73", "所有信息", applylists.value);
        readlist.value = applylists.value.filter((item) => item.is_read === 1);
        loadData();
        const allApplicantsInfo = await Promise.all(
          applylists.value.map(async (applicant) => {
            const userRes = await getuserInformation(applicant.uid);
            return userRes;
          })
        );
        allApplicants.value = allApplicantsInfo;
      }
    };
    const getuserInformation = async (uid) => {
      const res = await service_sys_user.getuserInfo({
        uid
      });
      if (res.data.code == "200") {
        return res.data.data;
      }
    };
    const getzhaopinDetails = async (jobid) => {
      const res = await service_sys_job.jobInfo({
        jobid
      });
      if (res.data.code == "200") {
        return res.data.data;
      }
    };
    const loadData = async () => {
      await Promise.all(
        applylists.value.map(async (item) => {
          const detail = await getzhaopinDetails(item.jobid);
          jobDetailsMap.value[item.jobid] = detail;
        })
      );
    };
    const getJobTitle = (jobid) => {
      var _a;
      return ((_a = jobDetailsMap.value[jobid]) == null ? void 0 : _a.title) || "加载中...";
    };
    const toZhaopinDetails = async (item) => {
      const res = await service_sys_job.applyRead({
        applyid: item.uid,
        uid: item.add_id,
        identity: item.add_identity
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/zhaopinlist.vue:125", "已读", res);
        getapplylist();
      }
      common_vendor.index.navigateTo({
        url: `/pages/my/publish/zhaopindetails?jobid=${item.jobid}&myjob=true`
      });
    };
    const makePhone = async (phone) => {
      if (!await utils_authGuard.ensureLogin())
        return;
      common_vendor.index.makePhoneCall({
        phoneNumber: phone
      });
    };
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
          common_vendor.index.__f__("log", "at pages/my/zhaopinlist.vue:144", userInfo.value);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          getapplylist();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/zhaopinlist.vue:152", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/zhaopinlist.vue:155", "初始化失败:", error);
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
        c: common_vendor.f(applylists.value, (item, index, i0) => {
          var _a, _b, _c, _d, _e;
          return {
            a: `${common_vendor.unref(config_config.baseimage)}${(_a = allApplicants.value[index]) == null ? void 0 : _a.head_img}`,
            b: common_vendor.t(((_b = allApplicants.value[index]) == null ? void 0 : _b.nickname) ? (_c = allApplicants.value[index]) == null ? void 0 : _c.nickname : (_d = allApplicants.value[index]) == null ? void 0 : _d.name),
            c: common_vendor.t((_e = allApplicants.value[index]) == null ? void 0 : _e.account_phone),
            d: "6823ac0e-1-" + i0,
            e: common_vendor.o(($event) => {
              var _a2;
              return makePhone((_a2 = allApplicants.value[index]) == null ? void 0 : _a2.account_phone);
            }, index),
            f: common_vendor.t(getJobTitle(item.jobid)),
            g: common_vendor.t(item.addtime),
            h: common_vendor.t(item.is_read == 1 ? "已读" : ""),
            i: index,
            j: common_vendor.o(($event) => toZhaopinDetails(item), index)
          };
        }),
        d: common_vendor.p({
          name: "phone",
          color: "#333",
          size: "24"
        }),
        e: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-6823ac0e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/zhaopinlist.js.map
