"use strict";
const utils_request = require("../../utils/request.js");
async function shoplist(body, options) {
  return utils_request.req("/let/shoplist", {
    method: "GET",
    data: body || {},
    ...options || {}
  });
}
async function createChe(body, options) {
  return utils_request.req("/let/create", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function showChe(body, options) {
  return utils_request.req("/let/show", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function deleteChe(body, options) {
  return utils_request.req("/let/delete", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function editChe(body, options) {
  return utils_request.req("/let/edit", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function ownList(body, options) {
  return utils_request.req("/let/ownList", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
exports.createChe = createChe;
exports.deleteChe = deleteChe;
exports.editChe = editChe;
exports.ownList = ownList;
exports.shoplist = shoplist;
exports.showChe = showChe;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/let.js.map
