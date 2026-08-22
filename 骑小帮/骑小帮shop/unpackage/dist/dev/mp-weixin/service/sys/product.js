"use strict";
const utils_request = require("../../utils/request.js");
async function productCreat(body, options) {
  return utils_request.req("/product/create", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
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
async function productDown(body, options) {
  return utils_request.req("/product/down", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function productDelete(body, options) {
  return utils_request.req("/product/delete", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function productEdit(body, options) {
  return utils_request.req("/product/edit", {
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
async function sendProduct(body, options) {
  return utils_request.req("/product/sendProduct", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function addSku(body, options) {
  return utils_request.req("/product/addSku", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function deleteSku(body, options) {
  return utils_request.req("/product/deleteSku", {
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
exports.addSku = addSku;
exports.createOrder = createOrder;
exports.deleteSku = deleteSku;
exports.ownOrder = ownOrder;
exports.productCreat = productCreat;
exports.productDelete = productDelete;
exports.productDown = productDown;
exports.productEdit = productEdit;
exports.productInfo = productInfo;
exports.productList = productList;
exports.productOwnlist = productOwnlist;
exports.sendProduct = sendProduct;
exports.warrantyList = warrantyList;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/product.js.map
