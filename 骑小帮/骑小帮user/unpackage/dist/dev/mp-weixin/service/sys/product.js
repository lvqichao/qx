"use strict";
const utils_request = require("../../utils/request.js");
async function productList(body, options) {
  return utils_request.req("/product/list", {
    method: "GET",
    data: body || {},
    ...options || {}
  });
}
async function productOwnlist(body, options) {
  return utils_request.req("/product/ownlist", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function productInfo(body, options) {
  return utils_request.req("/product/info", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function createOrder(body, options) {
  return utils_request.req("/product/createOrder", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function ownOrder(body, options) {
  return utils_request.req("/product/ownOrder", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function reciveProduct(body, options) {
  return utils_request.req("/product/reciveProduct", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function productRefund(body, options) {
  return utils_request.req("/product/refund", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function warrantyList(body, options) {
  return utils_request.req("/product/warrantyList", {
    method: "GET",
    data: body || {},
    ...options || {}
  });
}
exports.createOrder = createOrder;
exports.ownOrder = ownOrder;
exports.productInfo = productInfo;
exports.productList = productList;
exports.productOwnlist = productOwnlist;
exports.productRefund = productRefund;
exports.reciveProduct = reciveProduct;
exports.warrantyList = warrantyList;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/product.js.map
