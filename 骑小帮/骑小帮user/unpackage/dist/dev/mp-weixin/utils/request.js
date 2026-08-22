"use strict";
const common_vendor = require("../common/vendor.js");
const config_config = require("../config/config.js");
let loadingCount = 0;
const showLoading = () => {
  if (++loadingCount === 1) {
    common_vendor.index.showLoading({ title: "加载中...", mask: true });
  }
};
const hideLoading = () => {
  if (--loadingCount <= 0) {
    common_vendor.index.hideLoading();
    loadingCount = 0;
  }
};
const req = async (url, options = {}) => {
  var _a;
  const fullUrl = options.custom ? url : `/api${url}`.replace(config_config.base.req.baseUrl, config_config.base.req.mapUrl);
  const token = common_vendor.index.getStorageSync("token");
  if (!options.hideLoad)
    showLoading();
  try {
    const [error, res] = await new Promise((resolve) => {
      common_vendor.index.request({
        url: fullUrl,
        method: options.method || "GET",
        data: options.data,
        header: { "ohd": token, ...options.header },
        timeout: options.timeout ?? 6e4,
        dataType: options.dataType ?? "json",
        responseType: options.responseType ?? "text",
        success: (res2) => resolve([null, res2]),
        fail: (err) => resolve([err, null])
      });
    });
    if (error)
      throw error;
    if (res.statusCode !== 200) {
      throw {
        code: res.statusCode,
        message: `HTTP Error [${res.statusCode}]`,
        response: res
      };
    }
    if (((_a = res.data) == null ? void 0 : _a.code) !== void 0 && String(res.data.code) !== "200") {
      if (!options.hideAutoRedirect && res.data.code) {
        handleBusinessCodeRedirect(Number(res.data.code));
      }
      throw res.data;
    }
    return res;
  } catch (error) {
    if (!options.hideErrorToast) {
      const rawMessage = (error == null ? void 0 : error.message) ?? (error == null ? void 0 : error.msg);
      const message = typeof rawMessage === "string" || typeof rawMessage === "number" ? String(rawMessage) : "请求失败，请稍后重试";
      common_vendor.index.showToast({ title: message, icon: "none" });
    }
    throw error;
  } finally {
    if (!options.hideLoad)
      setTimeout(hideLoading, 300);
  }
};
const handleBusinessCodeRedirect = (code) => {
  if (code === 107) {
    common_vendor.index.removeStorageSync("token");
    common_vendor.index.removeStorageSync("userInfo");
    common_vendor.index.removeStorageSync("ordercount");
    return;
  }
  const redirectMap = {
    403: "/pages/error/403",
    404: "/pages/error/404",
    500: "/pages/error/500"
  };
  if (redirectMap[code]) {
    common_vendor.index.redirectTo({ url: redirectMap[code] });
  }
};
exports.req = req;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/request.js.map
