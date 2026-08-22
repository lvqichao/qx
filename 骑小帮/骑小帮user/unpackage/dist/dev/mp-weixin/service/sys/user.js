"use strict";
const utils_request = require("../../utils/request.js");
async function login(body, options) {
  return utils_request.req("/user/login", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function wxPhone(body, options) {
  return utils_request.req("/user/wxPhone", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function getDxCode(body, options) {
  return utils_request.req("/user/getDxCode", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function forget(body, options) {
  return utils_request.req("/user/forget", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function changePhone(body, options) {
  return utils_request.req("/user/changePhone", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function userRegister(body, options) {
  return utils_request.req("/user/register", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function userDelete(body, options) {
  return utils_request.req("/user/delete", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function userEdit(body, options) {
  return utils_request.req("/user/edit", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function userAuth(body, options) {
  return utils_request.req("/user/auth", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function addressList(body, options) {
  return utils_request.req("/address/list", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function addAddress(body, options) {
  return utils_request.req("/address/add", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function editAddress(body, options) {
  return utils_request.req("/address/edit", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function defaultAddress(body, options) {
  return utils_request.req("/address/default", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function deleteAddress(body, options) {
  return utils_request.req("/address/delete", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function getCycleList(body, options) {
  return utils_request.req("/cycle/list", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function addCycle(body, options) {
  return utils_request.req("/cycle/add", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function infoCycle(body, options) {
  return utils_request.req("/cycle/info", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function editCycle(body, options) {
  return utils_request.req("/cycle/edit", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function deleteCycle(body, options) {
  return utils_request.req("/cycle/delete", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function shoplist(body, options) {
  return utils_request.req("/let/shoplist", {
    method: "GET",
    data: body || {},
    ...options || {}
  });
}
async function tokenLogin(body, options) {
  return utils_request.req("/user/tokenLogin", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function getuserInfo(body, options) {
  return utils_request.req("/user/info", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
exports.addAddress = addAddress;
exports.addCycle = addCycle;
exports.addressList = addressList;
exports.changePhone = changePhone;
exports.defaultAddress = defaultAddress;
exports.deleteAddress = deleteAddress;
exports.deleteCycle = deleteCycle;
exports.editAddress = editAddress;
exports.editCycle = editCycle;
exports.forget = forget;
exports.getCycleList = getCycleList;
exports.getDxCode = getDxCode;
exports.getuserInfo = getuserInfo;
exports.infoCycle = infoCycle;
exports.login = login;
exports.shoplist = shoplist;
exports.tokenLogin = tokenLogin;
exports.userAuth = userAuth;
exports.userDelete = userDelete;
exports.userEdit = userEdit;
exports.userRegister = userRegister;
exports.wxPhone = wxPhone;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/user.js.map
