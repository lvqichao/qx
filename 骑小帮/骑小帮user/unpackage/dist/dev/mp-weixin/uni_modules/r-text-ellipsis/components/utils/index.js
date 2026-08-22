"use strict";
const common_vendor = require("../../../../common/vendor.js");
const GetRect = (selector, _this, all) => {
  return new Promise((resolve, reject) => {
    common_vendor.index.createSelectorQuery().in(_this)[all ? "selectAll" : "select"](selector).boundingClientRect((rect) => {
      if (all && Array.isArray(rect) && rect.length) {
        resolve(rect);
      }
      if (!all && rect) {
        resolve(rect);
      }
      reject(rect);
    }).exec();
  });
};
function ceil(number, precision = 0) {
  const factor = Math.pow(10, precision);
  return Math.ceil(number * factor) / factor;
}
function round(number, precision = 0) {
  const factor = Math.pow(10, precision);
  return Math.round(number * factor) / factor;
}
exports.GetRect = GetRect;
exports.ceil = ceil;
exports.round = round;
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/r-text-ellipsis/components/utils/index.js.map
