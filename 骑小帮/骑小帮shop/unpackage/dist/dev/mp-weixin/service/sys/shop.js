"use strict";
const utils_request = require("../../utils/request.js");
async function bannerList(body, options) {
  return utils_request.req("/banner/list", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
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
async function shopAuth(body, options) {
  return utils_request.req("/shop/auth", {
    method: "POST",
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
async function shopWallet(body, options) {
  return utils_request.req("/shop/wallet", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function shopCoupon(body, options) {
  return utils_request.req("/shop/coupon", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function shopRedPacketList(body, options) {
  return utils_request.req("/shop/redpacketlist", {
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
exports.keyword = keyword;
exports.rescueList = rescueList;
exports.shopAuth = shopAuth;
exports.shopBrand = shopBrand;
exports.shopCoupon = shopCoupon;
exports.shopInfo = shopInfo;
exports.shopRedPacketList = shopRedPacketList;
exports.shopService = shopService;
exports.shopTag = shopTag;
exports.shopWallet = shopWallet;
exports.shoplist = shoplist;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/shop.js.map
