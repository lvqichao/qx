"use strict";
const common_vendor = require("../../../common/vendor.js");
const service_sys_user = require("../../../service/sys/user.js");
if (!Array) {
  const _easycom_up_input2 = common_vendor.resolveComponent("up-input");
  _easycom_up_input2();
}
const _easycom_up_input = () => "../../../uni_modules/uview-plus/components/u-input/u-input.js";
if (!Math) {
  _easycom_up_input();
}
const _sfc_main = {
  __name: "changepassword",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const phone = common_vendor.ref();
    const code = common_vendor.ref();
    const isCounting = common_vendor.ref(false);
    const countdown = common_vendor.ref(60);
    const psd = common_vendor.ref("");
    const qpsd = common_vendor.ref("");
    const sendCode = async () => {
      if (!validatePhone(phone.value)) {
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
    function validatePhone(phone2) {
      const phoneRegex = /^1[3-9]\d{9}$/;
      return phoneRegex.test(phone2);
    }
    const changePsd = async () => {
      if (!phone.value || !code.value || !psd.value || !qpsd.value) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      if (!validatePhone(phone.value)) {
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
      const res = await service_sys_user.forget({
        account_phone: phone.value,
        code: code.value,
        new_password: psd.value,
        identity: 1
        //1普通用户  2商户
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "修改密码成功",
          icon: "success"
        });
        common_vendor.index.removeStorageSync("userInfo");
        userInfo.value = null;
        setTimeout(() => {
          common_vendor.index.navigateTo({
            url: "/pages/login/loginpage"
          });
        }, 2e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "修改密码失败，请重试",
          icon: "none"
        });
      }
    };
    common_vendor.onMounted(() => {
      const userInfoStr = common_vendor.index.getStorageSync("userInfo");
      userInfo.value = JSON.parse(userInfoStr);
    });
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myset/changepassword.vue:203", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(($event) => phone.value = $event),
        b: common_vendor.p({
          placeholder: "请输入手机号",
          placeholderStyle: "font-size: 34rpx; color: #999;",
          border: "none",
          maxlength: "20",
          modelValue: phone.value
        }),
        c: common_vendor.o(($event) => code.value = $event),
        d: common_vendor.p({
          placeholder: "请输入验证码",
          placeholderStyle: "font-size: 34rpx; color: #999;",
          border: "none",
          maxlength: "20",
          modelValue: code.value
        }),
        e: common_vendor.t(isCounting.value ? `${countdown.value}秒后重发` : "获取验证码"),
        f: isCounting.value ? 1 : "",
        g: common_vendor.o(sendCode),
        h: common_vendor.o(($event) => psd.value = $event),
        i: common_vendor.p({
          placeholder: "请输入新密码",
          placeholderStyle: "font-size: 34rpx; color: #999;",
          border: "none",
          maxlength: "20",
          modelValue: psd.value
        }),
        j: common_vendor.o(($event) => qpsd.value = $event),
        k: common_vendor.p({
          placeholder: "确认密码",
          placeholderStyle: "font-size: 34rpx; color: #999;",
          border: "none",
          maxlength: "20",
          modelValue: qpsd.value
        }),
        l: common_vendor.o(changePsd),
        m: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-06a9c2c2"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/myset/changepassword.js.map
