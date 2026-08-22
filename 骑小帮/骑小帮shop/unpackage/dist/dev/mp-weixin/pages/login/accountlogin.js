"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_user = require("../../service/sys/user.js");
const utils_subscribe = require("../../utils/subscribe.js");
const utils_auth = require("../../utils/auth.js");
const _sfc_main = {
  __name: "accountlogin",
  setup(__props) {
    const currentMode = common_vendor.ref("account");
    const account = common_vendor.ref("");
    const psd = common_vendor.ref("");
    const phone = common_vendor.ref("");
    const code = common_vendor.ref("");
    const isCounting = common_vendor.ref(false);
    const countdown = common_vendor.ref(60);
    const ensureWxLoginCode = () => new Promise((resolve) => {
      common_vendor.index.login({
        provider: "weixin",
        success: (res) => resolve(res.code || ""),
        fail: () => resolve("")
      });
    });
    const switchMode = (mode) => {
      currentMode.value = mode;
    };
    const sendCode = async () => {
      if (!phone.value || !/^1[3-9]\d{9}$/.test(phone.value)) {
        common_vendor.index.showToast({ title: "请输入有效的手机号", icon: "none" });
        return;
      }
      if (isCounting.value)
        return;
      const res = await service_sys_user.getDxCode({ phone: phone.value, type: "1" });
      if (res.data.code === "200") {
        common_vendor.index.showToast({ title: "验证码已发送", icon: "success" });
        startCountdown();
      } else {
        common_vendor.index.showToast({ title: res.data.msg || "发送失败", icon: "none" });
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
      if (currentMode.value === "account") {
        if (!account.value || !psd.value) {
          common_vendor.index.showToast({ title: "请填写完整信息", icon: "none" });
          return;
        }
        const wxCode = await ensureWxLoginCode();
        const res = await service_sys_user.login({
          account_phone: account.value,
          logintype: "1",
          password: psd.value,
          identity: 2,
          wx_code: wxCode
        });
        if (res.data.code === "200") {
          utils_auth.setLoginData(res.data.token, res.data.date);
          utils_auth.notifyLoginSuccess();
          await utils_subscribe.requestOrderSubscribeMessage();
          common_vendor.index.showToast({ title: "登录成功", icon: "success" });
          setTimeout(() => common_vendor.index.switchTab({ url: "/pages/index/index" }), 1e3);
        } else {
          common_vendor.index.showToast({ title: res.data.msg || "登录失败", icon: "none" });
        }
      } else {
        if (!phone.value || !code.value) {
          common_vendor.index.showToast({ title: "请填写完整信息", icon: "none" });
          return;
        }
        const wxCode = await ensureWxLoginCode();
        const res = await service_sys_user.login({
          account_phone: phone.value,
          logintype: "2",
          code: code.value,
          identity: 2,
          wx_code: wxCode
        });
        if (res.data.code === "200") {
          utils_auth.setLoginData(res.data.token, res.data.date);
          utils_auth.notifyLoginSuccess();
          await utils_subscribe.requestOrderSubscribeMessage();
          common_vendor.index.showToast({ title: "登录成功", icon: "success" });
          setTimeout(() => common_vendor.index.switchTab({ url: "/pages/index/index" }), 1e3);
        } else {
          common_vendor.index.showToast({ title: res.data.msg || "登录失败", icon: "none" });
        }
      }
    };
    const forgetPassword = () => common_vendor.index.navigateTo({ url: "/pages/login/getnewpsd" });
    const forgetPhone = () => common_vendor.index.navigateTo({ url: "/pages/login/changephone" });
    const toRegist = () => common_vendor.index.navigateTo({ url: "/pages/login/userregister" });
    common_vendor.onUnload(() => {
      utils_auth.notifyLoginCancel();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: currentMode.value === "account" ? 1 : "",
        b: common_vendor.o(($event) => switchMode("account")),
        c: currentMode.value === "phone" ? 1 : "",
        d: common_vendor.o(($event) => switchMode("phone")),
        e: currentMode.value === "account"
      }, currentMode.value === "account" ? {
        f: account.value,
        g: common_vendor.o(($event) => account.value = $event.detail.value),
        h: psd.value,
        i: common_vendor.o(($event) => psd.value = $event.detail.value)
      } : {}, {
        j: currentMode.value === "phone"
      }, currentMode.value === "phone" ? {
        k: phone.value,
        l: common_vendor.o(($event) => phone.value = $event.detail.value),
        m: code.value,
        n: common_vendor.o(($event) => code.value = $event.detail.value),
        o: common_vendor.t(isCounting.value ? `${countdown.value}s` : "获取验证码"),
        p: isCounting.value ? 1 : "",
        q: common_vendor.o(sendCode)
      } : {}, {
        r: currentMode.value === "account"
      }, currentMode.value === "account" ? {
        s: common_vendor.o(forgetPassword)
      } : {}, {
        t: currentMode.value === "phone"
      }, currentMode.value === "phone" ? {
        v: common_vendor.o(forgetPhone)
      } : {}, {
        w: common_vendor.o(toRegist),
        x: common_vendor.o(handleLogin),
        y: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-2af64f6b"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/accountlogin.js.map
