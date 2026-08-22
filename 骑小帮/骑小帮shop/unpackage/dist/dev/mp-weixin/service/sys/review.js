"use strict";
const utils_request = require("../../utils/request.js");
async function reviewIndex(body, options) {
  return utils_request.req("/review/index", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
exports.reviewIndex = reviewIndex;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/review.js.map
