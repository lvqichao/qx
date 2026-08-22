"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_user = require("../../service/sys/user.js");
const utils_auth = require("../../utils/auth.js");
if (!Array) {
  const _easycom_up_input2 = common_vendor.resolveComponent("up-input");
  _easycom_up_input2();
}
const _easycom_up_input = () => "../../uni_modules/uview-plus/components/u-input/u-input.js";
if (!Math) {
  _easycom_up_input();
}
const _sfc_main = {
  __name: "loginpage",
  setup(__props) {
    const currentMode = common_vendor.ref("account");
    const account = common_vendor.ref("");
    const psd = common_vendor.ref("");
    const phone = common_vendor.ref("");
    const code = common_vendor.ref("");
    const isCounting = common_vendor.ref(false);
    const countdown = common_vendor.ref(60);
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
    const switchMode = (mode) => {
      currentMode.value = mode;
    };
    const sendCode = async () => {
      if (!phone.value || !/^1[3-9]\d{9}$/.test(phone.value)) {
        common_vendor.index.showToast({
          title: "请输入有效的手机号",
          icon: "none"
        });
        return;
      }
      if (isCounting.value)
        return;
      const res = await service_sys_user.getDxCode({
        phone: phone.value,
        type: "1"
        //向本机发送  2向辅助联系人发送验证码
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "验证码已发送，请注意查收",
          icon: "success"
        });
        startCountdown();
      } else {
        common_vendor.index.showToast({
          //// 后端返回失败，提示错误信息
          title: res.data.msg || "发送验证码失败，请重试",
          icon: "none"
        });
      }
    };
    const startCountdown = () => {
      isCounting.value = true;
      const timer = setInterval(() => {
        countdown.value -= 1;
        if (countdown.value <= 0) {
          clearInterval(timer);
          countdown.value = 60;
          isCounting.value = false;
        }
      }, 1e3);
    };
    const handleLogin = async () => {
      if (currentMode.value == "account") {
        if (!account.value || !psd.value) {
          common_vendor.index.showToast({
            title: "请填写完整信息",
            icon: "none"
          });
          return;
        }
        const res = await service_sys_user.login({
          account_phone: account.value,
          logintype: "1",
          //登录方式:1密码  2验证码
          password: psd.value,
          identity: 2
          //1普通用户  2商户
        });
        if (res.data.code == "200") {
          common_vendor.index.setStorageSync("userInfo", JSON.stringify(res.data.date));
          common_vendor.index.removeStorageSync("token");
          common_vendor.index.setStorageSync("token", res.data.token);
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
        } else {
          common_vendor.index.showToast({
            title: res.data.msg || "登录失败，请重试",
            icon: "none"
          });
        }
      } else if (currentMode.value == "phone") {
        if (!phone.value || !code.value) {
          common_vendor.index.showToast({
            title: "请填写完整信息",
            icon: "none"
          });
          return;
        }
        const res = await service_sys_user.login({
          account_phone: phone.value,
          logintype: "2",
          //登录方式:1密码  2验证码
          code: code.value,
          identity: 2
          //1普通用户  2商户
        });
        if (res.data.code == "200") {
          common_vendor.index.__f__("log", "at pages/login/loginpage.vue:219", res);
          common_vendor.index.setStorageSync("userInfo", JSON.stringify(res.data.date));
          common_vendor.index.removeStorageSync("token");
          common_vendor.index.setStorageSync("token", res.data.token);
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
        } else {
          common_vendor.index.showToast({
            title: res.data.msg || "登录失败，请重试",
            icon: "none"
          });
        }
      }
    };
    const forgetPassword = () => {
      common_vendor.index.navigateTo({
        url: "/pages/login/getnewpsd"
      });
    };
    const forgetPhone = () => {
      common_vendor.index.navigateTo({
        url: "/pages/login/changephone"
      });
    };
    const toRegist = () => {
      common_vendor.index.navigateTo({
        url: "/pages/login/userregister"
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(goBack),
        b: common_vendor.n(currentMode.value === "account" ? "active" : ""),
        c: common_vendor.o(($event) => switchMode("account")),
        d: common_vendor.n(currentMode.value === "phone" ? "active" : ""),
        e: common_vendor.o(($event) => switchMode("phone")),
        f: currentMode.value === "account"
      }, currentMode.value === "account" ? {
        g: account.value,
        h: common_vendor.o(($event) => account.value = $event.detail.value),
        i: common_vendor.o(($event) => psd.value = $event),
        j: common_vendor.p({
          type: "password",
          placeholder: "请输入密码",
          placeholderStyle: "font-size:16px",
          border: "none",
          clearable: true,
          modelValue: psd.value
        })
      } : {}, {
        k: currentMode.value === "phone"
      }, currentMode.value === "phone" ? {
        l: common_vendor.o(($event) => phone.value = $event),
        m: common_vendor.p({
          type: "number",
          placeholder: "请输入手机号",
          placeholderStyle: "font-size:16px",
          border: "none",
          clearable: true,
          modelValue: phone.value
        }),
        n: code.value,
        o: common_vendor.o(($event) => code.value = $event.detail.value),
        p: common_vendor.t(isCounting.value ? `${countdown.value}秒后重发` : "发送验证码"),
        q: isCounting.value ? 1 : "",
        r: common_vendor.o(sendCode)
      } : {}, {
        s: currentMode.value === "account"
      }, currentMode.value === "account" ? {
        t: common_vendor.o(forgetPassword)
      } : {}, {
        v: currentMode.value === "phone"
      }, currentMode.value === "phone" ? {
        w: common_vendor.o(forgetPhone)
      } : {}, {
        x: common_vendor.o(toRegist),
        y: common_vendor.o(handleLogin),
        z: common_vendor.o(browseAsGuest),
        A: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-6ab283d0"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/loginpage.js.map
