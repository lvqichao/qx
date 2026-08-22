"use strict";
const utils_request = require("../../utils/request.js");
async function reviewAdd(body, options) {
  return utils_request.req("/review/add", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function reviewIndex(body, options) {
  return utils_request.req("/review/index", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
exports.reviewAdd = reviewAdd;
exports.reviewIndex = reviewIndex;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/review.js.map
