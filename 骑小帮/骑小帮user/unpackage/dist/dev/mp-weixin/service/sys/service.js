"use strict";
const utils_request = require("../../utils/request.js");
async function servicePublish(body, options) {
  return utils_request.req("/service/publish", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function serviceInfo(body, options) {
  return utils_request.req("/service/info", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function userCancel(body, options) {
  return utils_request.req("/service/userCancel", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function ownOrder(body, options) {
  return utils_request.req("/service/ownOrder", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function priceup(body, options) {
  return utils_request.req("/service/priceup", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function userConfirm(body, options) {
  return utils_request.req("/service/userConfirm", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function publishTwo(body, options) {
  return utils_request.req("/service/publishTwo", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
exports.ownOrder = ownOrder;
exports.priceup = priceup;
exports.publishTwo = publishTwo;
exports.serviceInfo = serviceInfo;
exports.servicePublish = servicePublish;
exports.userCancel = userCancel;
exports.userConfirm = userConfirm;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/service.js.map
