"use strict";
const common_vendor = require("../common/vendor.js");
const ORDER_SUBSCRIBE_TEMPLATE_ID = "TTV7s2P845o2B5K3wGaUPFUDd5oZBfUtuDnEsmaX0bo";
function requestOrderSubscribeMessage() {
  return new Promise((resolve) => {
    if (!common_vendor.index.requestSubscribeMessage) {
      resolve({ ok: false, reason: "requestSubscribeMessage unavailable" });
      return;
    }
    common_vendor.index.requestSubscribeMessage({
      tmplIds: [ORDER_SUBSCRIBE_TEMPLATE_ID],
      success: (res) => {
        common_vendor.index.__f__("log", "at utils/subscribe.js:13", "订单订阅授权结果:", res);
        resolve({ ok: true, result: res });
      },
      fail: (err) => {
        common_vendor.index.__f__("warn", "at utils/subscribe.js:17", "订单订阅授权失败:", err);
        resolve({ ok: false, reason: err });
      }
    });
  });
}
exports.requestOrderSubscribeMessage = requestOrderSubscribeMessage;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/subscribe.js.map
