"use strict";
const utils_request = require("../../utils/request.js");
async function shopBrand(body, options) {
  return utils_request.req("/shop/brand", {
    method: "GET",
    data: body || {},
    ...options || {}
  });
}
async function shopTag(body, options) {
  return utils_request.req("/shop/tag", {
    method: "GET",
    data: body || {},
    ...options || {}
  });
}
async function shopService(body, options) {
  return utils_request.req("/shop/service", {
    method: "GET",
    data: body || {},
    ...options || {}
  });
}
async function rescueList(body, options) {
  return utils_request.req("/shop/rescueList", {
    method: "GET",
    data: body || {},
    ...options || {}
  });
}
async function shopInfo(body, options) {
  return utils_request.req("/shop/info", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function shoplist(body, options) {
  return utils_request.req("/shop/list", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function bannerList(body, options) {
  return utils_request.req("/banner/list", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function couponlist(body, options) {
  return utils_request.req("/shop/couponlist", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function getcoupon(body, options) {
  return utils_request.req("/shop/getcoupon", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function mycoupon(body, options) {
  return utils_request.req("/shop/mycoupon", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function keyword(body, options) {
  return utils_request.req("/shop/keyword", {
    method: "GET",
    data: body || {},
    ...options || {}
  });
}
exports.bannerList = bannerList;
exports.couponlist = couponlist;
exports.getcoupon = getcoupon;
exports.keyword = keyword;
exports.mycoupon = mycoupon;
exports.rescueList = rescueList;
exports.shopBrand = shopBrand;
exports.shopInfo = shopInfo;
exports.shopService = shopService;
exports.shopTag = shopTag;
exports.shoplist = shoplist;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/shop.js.map
