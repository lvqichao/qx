"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_user = require("../../service/sys/user.js");
const utils_auth = require("../../utils/auth.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _easycom_up_checkbox2 = common_vendor.resolveComponent("up-checkbox");
  (_easycom_up_icon2 + _easycom_up_checkbox2)();
}
const _easycom_up_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_up_checkbox = () => "../../uni_modules/uview-plus/components/u-checkbox/u-checkbox.js";
if (!Math) {
  (_easycom_up_icon + _easycom_up_checkbox)();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const aloneChecked = common_vendor.ref(false);
    const phoneLoginLoading = common_vendor.ref(false);
    const goHome = () => common_vendor.index.switchTab({ url: "/pages/index/index" });
    const goBack = () => {
      const pages = getCurrentPages();
      if (pages.length > 1) {
        common_vendor.index.navigateBack();
        return;
      }
      goHome();
    };
    const browseAsGuest = () => {
      var _a, _b;
      const pages = getCurrentPages();
      for (let index = pages.length - 2; index >= 0; index -= 1) {
        if (!((_b = (_a = pages[index]) == null ? void 0 : _a.route) == null ? void 0 : _b.startsWith("pages/login/"))) {
          common_vendor.index.navigateBack({ delta: pages.length - 1 - index });
          return;
        }
      }
      goHome();
    };
    const checkboxChange = (n) => {
      aloneChecked.value = n;
      common_vendor.index.__f__("log", "at pages/login/index.vue:82", "用户是否同意协议:", aloneChecked.value);
    };
    const agreementToast = () => {
      common_vendor.index.showToast({
        title: "请勾选“我已阅读并同意《用户服务协议》《隐私协议》”！",
        icon: "none"
      });
    };
    const toLogin = () => {
      if (aloneChecked.value == true) {
        common_vendor.index.navigateTo({
          url: "/pages/login/loginpage"
        });
      } else {
        agreementToast();
      }
    };
    const checkAgreement = () => {
      if (!aloneChecked.value) {
        agreementToast();
        return false;
      }
      return true;
    };
    const handleGetPhoneNumber = async (e) => {
      if (!checkAgreement() || phoneLoginLoading.value)
        return;
      if (e.detail.errMsg !== "getPhoneNumber:ok") {
        common_vendor.index.showToast({
          title: "已取消手机号授权",
          icon: "none"
        });
        return;
      }
      const { code } = e.detail;
      if (!code) {
        common_vendor.index.showToast({
          title: "未获取到手机号授权信息，请重试",
          icon: "none"
        });
        return;
      }
      phoneLoginLoading.value = true;
      try {
        const res = await service_sys_user.wxPhone({
          phone_code: code,
          identity: 2
        }, { hideErrorToast: true });
        common_vendor.index.setStorageSync("userInfo", JSON.stringify(res.data.date));
        if (res.data.token) {
          common_vendor.index.removeStorageSync("token");
          common_vendor.index.setStorageSync("token", res.data.token);
        }
        utils_auth.notifyLoginSuccess();
        common_vendor.index.showToast({
          title: "登录成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.switchTab({
            url: "/pages/index/index"
          });
        }, 1e3);
      } catch (error) {
        common_vendor.index.showToast({
          title: (error == null ? void 0 : error.msg) || (error == null ? void 0 : error.message) || "登录失败，请重试",
          icon: "none"
        });
      } finally {
        phoneLoginLoading.value = false;
      }
    };
    const toservicexieyi = () => {
      common_vendor.index.navigateTo({
        url: "/pages/login/servicexieyi"
      });
    };
    const toyinsizhengce = () => {
      common_vendor.index.navigateTo({
        url: "/pages/login/yinsizhengce"
      });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          name: "arrow-left",
          color: "#333333",
          size: "18"
        }),
        b: common_vendor.o(goBack),
        c: `${common_vendor.unref(config_config.baseimg)}/welcom.png`,
        d: `${common_vendor.unref(config_config.baseimg)}/logo.png`,
        e: common_vendor.p({
          name: "phone",
          color: "#FFFFFF",
          size: "20"
        }),
        f: common_vendor.t(phoneLoginLoading.value ? "登录中..." : "手机号一键登录"),
        g: aloneChecked.value && !phoneLoginLoading.value ? "getPhoneNumber" : "",
        h: phoneLoginLoading.value,
        i: common_vendor.o(checkAgreement),
        j: common_vendor.o(handleGetPhoneNumber),
        k: common_vendor.o(toLogin),
        l: common_vendor.o(checkboxChange),
        m: common_vendor.o(($event) => aloneChecked.value = $event),
        n: common_vendor.p({
          customStyle: {
            marginBottom: "8px"
          },
          label: "",
          name: "agree",
          usedAlone: true,
          shape: "circle",
          activeColor: "#F3AC40",
          iconSize: "13px",
          size: "15px",
          checked: aloneChecked.value
        }),
        o: common_vendor.o(toservicexieyi),
        p: common_vendor.o(toyinsizhengce),
        q: common_vendor.o(browseAsGuest),
        r: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-d08ef7d4"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/index.js.map
