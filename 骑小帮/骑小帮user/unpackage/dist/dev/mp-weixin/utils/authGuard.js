"use strict";
const common_vendor = require("../common/vendor.js");
const service_sys_user = require("../service/sys/user.js");
const LOGIN_PAGE = "/pages/login/index";
const CERTIFY_PAGE = "/pages/my/mycertify/mycertify";
const CERTIFIED_STATE = "2";
const PROMPT_COOLDOWN = 1500;
let loginPromptTask = null;
let certifyPromptTask = null;
let lastLoginPromptClosedAt = 0;
let lastCertifyPromptClosedAt = 0;
const readStorageUserInfo = () => {
  try {
    const value = common_vendor.index.getStorageSync("userInfo");
    if (!value)
      return null;
    return typeof value === "string" ? JSON.parse(value) : value;
  } catch (error) {
    return null;
  }
};
const showConfirm = (params) => {
  return new Promise((resolve) => {
    common_vendor.index.showModal({
      ...params,
      success: (res) => resolve(Boolean(res.confirm)),
      fail: () => resolve(false)
    });
  });
};
const getCertifyContent = (state) => {
  const value = String(state ?? "");
  if (value === "1")
    return "实名认证正在审核中，审核通过后可使用该功能。";
  if (value === "3")
    return "实名认证未通过，请重新提交认证信息后再使用该功能。";
  if (value === "4")
    return "当前账号已注销，请重新登录后再使用该功能。";
  return "使用该功能前需要先完成实名认证。";
};
const getStoredUserInfo = () => readStorageUserInfo();
const isLoggedIn = () => {
  const token = common_vendor.index.getStorageSync("token");
  const userInfo = readStorageUserInfo();
  return Boolean(token && (userInfo == null ? void 0 : userInfo.id));
};
const updateStoredUserInfo = (patch) => {
  const current = readStorageUserInfo() || {};
  const next = {
    ...current,
    ...patch
  };
  common_vendor.index.setStorageSync("userInfo", JSON.stringify(next));
  return next;
};
const refreshStoredUserInfo = async () => {
  var _a;
  const current = readStorageUserInfo();
  if (!(current == null ? void 0 : current.id))
    return current;
  try {
    const res = await service_sys_user.getuserInfo({ uid: current.id }, { hideLoad: true, hideErrorToast: true, hideAutoRedirect: true });
    const latest = (_a = res == null ? void 0 : res.data) == null ? void 0 : _a.data;
    if (!latest)
      return current;
    return updateStoredUserInfo(latest);
  } catch (error) {
    return current;
  }
};
const ensureLogin = async () => {
  const token = common_vendor.index.getStorageSync("token");
  const userInfo = readStorageUserInfo();
  if (token && (userInfo == null ? void 0 : userInfo.id))
    return true;
  if (loginPromptTask)
    return loginPromptTask;
  if (Date.now() - lastLoginPromptClosedAt < PROMPT_COOLDOWN)
    return false;
  loginPromptTask = (async () => {
    const confirmed = await showConfirm({
      title: "请先登录",
      content: "登录后可使用该功能；暂不登录也可继续浏览当前页面。",
      confirmText: "去登录",
      cancelText: "暂不登录"
    });
    lastLoginPromptClosedAt = Date.now();
    if (confirmed) {
      common_vendor.index.navigateTo({ url: LOGIN_PAGE });
    }
    return false;
  })();
  try {
    return await loginPromptTask;
  } finally {
    loginPromptTask = null;
  }
};
const ensureLoginAndCertified = async () => {
  if (!await ensureLogin())
    return false;
  const userInfo = await refreshStoredUserInfo();
  if (String((userInfo == null ? void 0 : userInfo.state) ?? "") === CERTIFIED_STATE)
    return true;
  if (certifyPromptTask)
    return certifyPromptTask;
  if (Date.now() - lastCertifyPromptClosedAt < PROMPT_COOLDOWN)
    return false;
  certifyPromptTask = (async () => {
    const state = String((userInfo == null ? void 0 : userInfo.state) ?? "");
    const isWaiting = state === "1";
    const confirmed = await showConfirm({
      title: isWaiting ? "实名认证审核中" : "需要实名认证",
      content: getCertifyContent(userInfo == null ? void 0 : userInfo.state),
      confirmText: isWaiting ? "知道了" : "去认证",
      cancelText: "取消",
      showCancel: !isWaiting
    });
    lastCertifyPromptClosedAt = Date.now();
    if (confirmed && !isWaiting) {
      common_vendor.index.navigateTo({ url: CERTIFY_PAGE });
    }
    return false;
  })();
  try {
    return await certifyPromptTask;
  } finally {
    certifyPromptTask = null;
  }
};
exports.ensureLogin = ensureLogin;
exports.ensureLoginAndCertified = ensureLoginAndCertified;
exports.getStoredUserInfo = getStoredUserInfo;
exports.isLoggedIn = isLoggedIn;
exports.refreshStoredUserInfo = refreshStoredUserInfo;
exports.updateStoredUserInfo = updateStoredUserInfo;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/authGuard.js.map
