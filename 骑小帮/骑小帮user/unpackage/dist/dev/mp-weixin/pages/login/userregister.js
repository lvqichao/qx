"use strict";
const common_vendor = require("../../common/vendor.js");
const service_sys_user = require("../../service/sys/user.js");
if (!Array) {
  const _easycom_up_input2 = common_vendor.resolveComponent("up-input");
  _easycom_up_input2();
}
const _easycom_up_input = () => "../../uni_modules/uview-plus/components/u-input/u-input.js";
if (!Math) {
  _easycom_up_input();
}
const _sfc_main = {
  __name: "userregister",
  setup(__props) {
    let phone = common_vendor.ref("");
    let code = common_vendor.ref("");
    let isCounting = common_vendor.ref(false);
    let countdown = common_vendor.ref(60);
    let psd = common_vendor.ref("");
    let qpsd = common_vendor.ref("");
    let phonetwo = common_vendor.ref("");
    const loginCode = common_vendor.ref();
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
        //1向本机发送  2向辅助联系人发送验证码
        // identity:"1"  //1普通用户 2商户，只有向辅助联系人发送短信时使用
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
    function validatePhone(phone2) {
      const phoneRegex = /^1[3-9]\d{9}$/;
      return phoneRegex.test(phone2);
    }
    const oneClickLogin = () => {
      common_vendor.index.login({
        provider: "weixin",
        success: (loginRes) => {
          common_vendor.index.__f__("log", "at pages/login/userregister.vue:132", "loginRes", loginRes);
          loginCode.value = loginRes.code;
        },
        fail: (err) => {
          common_vendor.index.__f__("log", "at pages/login/userregister.vue:135", "登录失败：", err);
          common_vendor.index.showToast({
            title: "登录失败，请重试",
            icon: "none"
          });
        }
      });
    };
    const handleRegister = async () => {
      if (!phone.value || !code.value || !psd.value || !qpsd.value || !phonetwo.value) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      if (!validatePhone(phone.value) || !validatePhone(phonetwo.value)) {
        common_vendor.index.showToast({
          title: "请输入正确的手机号",
          icon: "none"
        });
        return;
      }
      if (psd.value !== qpsd.value) {
        common_vendor.index.showToast({
          title: "两次输入的密码不一致",
          icon: "none"
        });
        return;
      }
      const res = await service_sys_user.userRegister({
        account_phone: phone.value,
        password: psd.value,
        code: code.value,
        assist_phone: phonetwo.value,
        identity: 1,
        //1普通用户  2商户
        wx_code: loginCode.value
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/login/userregister.vue:177", res);
        common_vendor.index.showToast({
          title: "注册成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.navigateTo({
            url: "/pages/login/loginpage"
          });
        }, 2e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "注册失败，请重试",
          icon: "none"
        });
      }
    };
    const toLogin = () => {
      common_vendor.index.navigateTo({
        url: "/pages/login/loginpage"
      });
    };
    common_vendor.onMounted(() => {
      oneClickLogin();
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(($event) => common_vendor.isRef(phone) ? phone.value = $event : phone = $event),
        b: common_vendor.p({
          type: "number",
          placeholder: "请输入手机号",
          placeholderStyle: "font-size:16px",
          border: "none",
          clearable: true,
          modelValue: common_vendor.unref(phone)
        }),
        c: common_vendor.unref(code),
        d: common_vendor.o(($event) => common_vendor.isRef(code) ? code.value = $event.detail.value : code = $event.detail.value),
        e: common_vendor.t(common_vendor.unref(isCounting) ? `${common_vendor.unref(countdown)}秒后重发` : "发送验证码"),
        f: common_vendor.unref(isCounting) ? 1 : "",
        g: common_vendor.o(sendCode),
        h: common_vendor.o(($event) => common_vendor.isRef(psd) ? psd.value = $event : psd = $event),
        i: common_vendor.p({
          type: "password",
          placeholder: "请输入密码",
          placeholderStyle: "font-size:16px",
          border: "none",
          clearable: true,
          modelValue: common_vendor.unref(psd)
        }),
        j: common_vendor.o(($event) => common_vendor.isRef(qpsd) ? qpsd.value = $event : qpsd = $event),
        k: common_vendor.p({
          type: "password",
          placeholder: "请再次输如密码",
          placeholderStyle: "font-size:16px",
          border: "none",
          clearable: true,
          modelValue: common_vendor.unref(qpsd)
        }),
        l: common_vendor.o(($event) => common_vendor.isRef(phonetwo) ? phonetwo.value = $event : phonetwo = $event),
        m: common_vendor.p({
          type: "number",
          placeholder: "请输入手机号",
          placeholderStyle: "font-size:16px",
          border: "none",
          clearable: true,
          modelValue: common_vendor.unref(phonetwo)
        }),
        n: common_vendor.o(toLogin),
        o: common_vendor.o(handleRegister),
        p: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-76b08d47"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/userregister.js.map
