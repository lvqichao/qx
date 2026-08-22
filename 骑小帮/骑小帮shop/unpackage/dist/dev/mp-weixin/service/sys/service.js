"use strict";
const utils_request = require("../../utils/request.js");
async function serviceAccept(body, options) {
  return utils_request.req("/service/accept", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function uploadLocation(body, options) {
  return utils_request.req("/service/uploadLocation", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function weixiuArrive(body, options) {
  return utils_request.req("/service/arrive", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function serviceFinish(body, options) {
  return utils_request.req("/service/finish", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function changePrice(body, options) {
  return utils_request.req("/service/changePrice", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function listOne(body, options) {
  return utils_request.req("/service/listOne", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function listTwo(body, options) {
  return utils_request.req("/service/listTwo", {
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
async function ownOrder(body, options) {
  return utils_request.req("/service/ownOrder", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function checkhasNew(body, options) {
  return utils_request.req("/service/hasNew", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
exports.changePrice = changePrice;
exports.checkhasNew = checkhasNew;
exports.listOne = listOne;
exports.listTwo = listTwo;
exports.ownOrder = ownOrder;
exports.serviceAccept = serviceAccept;
exports.serviceFinish = serviceFinish;
exports.serviceInfo = serviceInfo;
exports.uploadLocation = uploadLocation;
exports.weixiuArrive = weixiuArrive;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/service.js.map
