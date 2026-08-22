"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
if (!Array) {
  const _easycom_up_input2 = common_vendor.resolveComponent("up-input");
  _easycom_up_input2();
}
const _easycom_up_input = () => "../../uni_modules/uview-plus/components/u-input/u-input.js";
if (!Math) {
  _easycom_up_input();
}
const _sfc_main = {
  __name: "hetong",
  setup(__props) {
    const jiafang = common_vendor.ref("襄阳蚂蚁帮帮网络科技有限公司");
    const yifang = common_vendor.ref("");
    const num = common_vendor.ref("");
    const today = /* @__PURE__ */ new Date();
    const year1 = today.getFullYear();
    const month1 = String(today.getMonth() + 1).padStart(2, "0");
    const day1 = String(today.getDate()).padStart(2, "0");
    const year = common_vendor.ref(null);
    const month = common_vendor.ref(null);
    const day = common_vendor.ref(null);
    return (_ctx, _cache) => {
      return {
        a: `${common_vendor.unref(config_config.baseimg)}/logo.png`,
        b: common_vendor.o(($event) => jiafang.value = $event),
        c: common_vendor.p({
          type: "text",
          disabled: true,
          disabledColor: "#fff",
          border: "bottom",
          modelValue: jiafang.value
        }),
        d: common_vendor.o(($event) => yifang.value = $event),
        e: common_vendor.p({
          type: "text",
          border: "bottom",
          modelValue: yifang.value
        }),
        f: common_vendor.o(($event) => num.value = $event),
        g: common_vendor.p({
          type: "text",
          border: "bottom",
          modelValue: num.value
        }),
        h: common_vendor.o(($event) => common_vendor.isRef(year1) ? year1.value = $event : null),
        i: common_vendor.p({
          type: "num",
          border: "bottom",
          disabled: true,
          disabledColor: "#fff",
          modelValue: common_vendor.unref(year1)
        }),
        j: common_vendor.o(($event) => common_vendor.isRef(month1) ? month1.value = $event : null),
        k: common_vendor.p({
          type: "num",
          border: "bottom",
          disabled: true,
          disabledColor: "#fff",
          modelValue: common_vendor.unref(month1)
        }),
        l: common_vendor.o(($event) => common_vendor.isRef(day1) ? day1.value = $event : null),
        m: common_vendor.p({
          type: "num",
          border: "bottom",
          disabled: true,
          disabledColor: "#fff",
          modelValue: common_vendor.unref(day1)
        }),
        n: common_vendor.o(($event) => year.value = $event),
        o: common_vendor.p({
          type: "num",
          border: "bottom",
          modelValue: year.value
        }),
        p: common_vendor.o(($event) => month.value = $event),
        q: common_vendor.p({
          type: "num",
          border: "bottom",
          modelValue: month.value
        }),
        r: common_vendor.o(($event) => day.value = $event),
        s: common_vendor.p({
          type: "num",
          border: "bottom",
          modelValue: day.value
        }),
        t: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-a750ae7c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/hetong.js.map
