"use strict";
const utils_request = require("../../utils/request.js");
async function wxpay(body, options) {
  return utils_request.req("/pay/wxpay", {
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
exports.wxpay = wxpay;
exports.wxpayproduct = wxpayproduct;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/pay.js.map
