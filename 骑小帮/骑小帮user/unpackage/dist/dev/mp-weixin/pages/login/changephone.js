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
  __name: "changephone",
  setup(__props) {
    const oldPhone = common_vendor.ref("");
    const newPhone = common_vendor.ref("");
    const code = common_vendor.ref("");
    const isCounting = common_vendor.ref(false);
    const countdown = common_vendor.ref(60);
    common_vendor.ref("");
    common_vendor.ref("");
    const sendCode = async () => {
      if (!newPhone.value || !/^1[3-9]\d{9}$/.test(newPhone.value)) {
        common_vendor.index.showToast({
          title: "请输入有效的手机号",
          icon: "none"
        });
        return;
      }
      if (isCounting.value)
        return;
      const res = await service_sys_user.getDxCode({
        phone: newPhone.value,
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
    const changetelPhone = async () => {
      if (!oldPhone.value || !newPhone.value || !code.value) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      const res = await service_sys_user.changePhone({
        account_phone: oldPhone.value,
        new_phone: newPhone.value,
        code: code.value,
        identity: 1
        //1普通用户  2商户
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "修改手机号成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.navigateTo({
            url: "/pages/login/loginpage"
          });
        }, 2e3);
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "修改手机号失败，请重试",
          icon: "none"
        });
      }
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(($event) => oldPhone.value = $event),
        b: common_vendor.p({
          type: "number",
          placeholder: "请输入旧手机号",
          placeholderStyle: "font-size:16px",
          border: "none",
          clearable: true,
          modelValue: oldPhone.value
        }),
        c: common_vendor.o(($event) => newPhone.value = $event),
        d: common_vendor.p({
          type: "number",
          placeholder: "请输入新手机号",
          placeholderStyle: "font-size:16px",
          border: "none",
          clearable: true,
          modelValue: newPhone.value
        }),
        e: code.value,
        f: common_vendor.o(($event) => code.value = $event.detail.value),
        g: common_vendor.t(isCounting.value ? `${countdown.value}秒后重发` : "发送验证码"),
        h: isCounting.value ? 1 : "",
        i: common_vendor.o(sendCode),
        j: common_vendor.o(changetelPhone),
        k: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-fb89aac8"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/changephone.js.map
