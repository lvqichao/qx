"use strict";
const utils_request = require("../../utils/request.js");
async function jobtypelist(body, options) {
  return utils_request.req("/job/jobtypelist", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function jobPublish(body, options) {
  return utils_request.req("/job/publish", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function jobList(body, options) {
  return utils_request.req("/job/list", {
    method: "GET",
    data: body || {},
    ...options || {}
  });
}
async function jobMyList(body, options) {
  return utils_request.req("/job/myList", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function jobInfo(body, options) {
  return utils_request.req("/job/info", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function jobDelete(body, options) {
  return utils_request.req("/job/delete", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function jobEdit(body, options) {
  return utils_request.req("/job/edit", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function applylist(body, options) {
  return utils_request.req("/job/applylist", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function applyRead(body, options) {
  return utils_request.req("/job/read", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
async function applyDelete(body, options) {
  return utils_request.req("/job/applydelete", {
    method: "POST",
    data: body || {},
    ...options || {}
  });
}
exports.applyDelete = applyDelete;
exports.applyRead = applyRead;
exports.applylist = applylist;
exports.jobDelete = jobDelete;
exports.jobEdit = jobEdit;
exports.jobInfo = jobInfo;
exports.jobList = jobList;
exports.jobMyList = jobMyList;
exports.jobPublish = jobPublish;
exports.jobtypelist = jobtypelist;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/service/sys/job.js.map
