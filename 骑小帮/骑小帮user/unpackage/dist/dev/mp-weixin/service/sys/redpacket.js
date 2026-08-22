"use strict";
const utils_request = require("../../utils/request.js");
async function redpacketList(body, options) {
  return utils_request.req("/redpacket/list", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function redpacketReceive(body, options) {
  return utils_request.req("/redpacket/receive", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function redpacketMine(body, options) {
  return utils_request.req("/redpacket/mine", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function redpacketUsable(body, options) {
  return utils_request.req("/redpacket/usable", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
exports.redpacketList = redpacketList;
exports.redpacketMine = redpacketMine;
exports.redpacketReceive = redpacketReceive;
exports.redpacketUsable = redpacketUsable;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/redpacket.js.map
