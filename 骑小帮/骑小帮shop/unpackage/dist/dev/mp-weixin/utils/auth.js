"use strict";
const common_vendor = require("../common/vendor.js");
const LOGIN_SUCCESS_EVENT = "auth:loginSuccess";
const LOGIN_CANCEL_EVENT = "auth:loginCancel";
function isLoggedIn() {
  const token = common_vendor.index.getStorageSync("token");
  const userInfo = common_vendor.index.getStorageSync("userInfo");
  return !!(token && userInfo);
}
function setLoginData(token, userInfo) {
  common_vendor.index.setStorageSync("token", token);
  common_vendor.index.setStorageSync("userInfo", JSON.stringify(userInfo));
}
function clearLoginData() {
  common_vendor.index.removeStorageSync("token");
  common_vendor.index.removeStorageSync("userInfo");
}
function notifyLoginSuccess() {
  common_vendor.index.$emit(LOGIN_SUCCESS_EVENT);
}
function notifyLoginCancel() {
  common_vendor.index.$emit(LOGIN_CANCEL_EVENT);
}
function onLoginSuccess(callback) {
  common_vendor.index.$on(LOGIN_SUCCESS_EVENT, callback);
}
function onLoginCancel(callback) {
  common_vendor.index.$on(LOGIN_CANCEL_EVENT, callback);
}
function offLoginSuccess(callback) {
  common_vendor.index.$off(LOGIN_SUCCESS_EVENT, callback);
}
function offLoginCancel(callback) {
  common_vendor.index.$off(LOGIN_CANCEL_EVENT, callback);
}
function requireLogin() {
  if (isLoggedIn())
    return Promise.resolve(true);
  return new Promise((resolve) => {
    common_vendor.index.showModal({
      title: "提示",
      content: "该功能需要登录后才能使用",
      confirmText: "去登录",
      cancelText: "暂不登录",
      success: (modalRes) => {
        if (!modalRes.confirm) {
          resolve(false);
          return;
        }
        const onSuccess = () => {
          offLoginSuccess(onSuccess);
          offLoginCancel(onCancel);
          resolve(true);
        };
        const onCancel = () => {
          offLoginSuccess(onSuccess);
          offLoginCancel(onCancel);
          resolve(false);
        };
        onLoginSuccess(onSuccess);
        onLoginCancel(onCancel);
        common_vendor.index.navigateTo({ url: "/pages/login/loginpage" });
      }
    });
  });
}
exports.clearLoginData = clearLoginData;
exports.notifyLoginCancel = notifyLoginCancel;
exports.notifyLoginSuccess = notifyLoginSuccess;
exports.requireLogin = requireLogin;
exports.setLoginData = setLoginData;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/auth.js.map
