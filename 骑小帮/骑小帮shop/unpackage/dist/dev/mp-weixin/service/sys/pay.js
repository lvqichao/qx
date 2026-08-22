"use strict";
const utils_request = require("../../utils/request.js");
async function lufei(body, options) {
  return utils_request.req("/lufei", {
    method: "GET",
    data: body || {},
    ...options || {}
  });
}
async function wxGetmoney(body, options) {
  return utils_request.req("/pay/wxGetmoney", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function wxpayproduct(body, options) {
  return utils_request.req("/pay/wxpayproduct", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
exports.lufei = lufei;
exports.wxGetmoney = wxGetmoney;
exports.wxpayproduct = wxpayproduct;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/pay.js.map
