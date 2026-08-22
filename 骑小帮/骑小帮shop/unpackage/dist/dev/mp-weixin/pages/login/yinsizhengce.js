"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {};
if (!Array) {
  const _component_uni_th = common_vendor.resolveComponent("uni-th");
  const _component_uni_tr = common_vendor.resolveComponent("uni-tr");
  const _component_uni_td = common_vendor.resolveComponent("uni-td");
  const _component_uni_table = common_vendor.resolveComponent("uni-table");
  (_component_uni_th + _component_uni_tr + _component_uni_td + _component_uni_table)();
}
function _sfc_render(_ctx, _cache) {
  return {
    a: common_vendor.p({
      width: "150",
      align: "center"
    }),
    b: common_vendor.p({
      width: "150",
      align: "center"
    }),
    c: common_vendor.p({
      width: "150",
      align: "center"
    }),
    d: common_vendor.p({
      width: "250",
      align: "center"
    }),
    e: common_vendor.p({
      width: "150",
      align: "center"
    }),
    f: common_vendor.p({
      width: "150",
      align: "center"
    }),
    g: common_vendor.p({
      border: true,
      stripe: true,
      emptyText: "暂无更多数据"
    }),
    h: common_vendor.gei(_ctx, "")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-0a1bbd44"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/yinsizhengce.js.map
