"use strict";
const common_vendor = require("../common/vendor.js");
function customNavBar() {
  const titleHeight = common_vendor.ref(0);
  const navigatorHeight = common_vendor.ref(0);
  const whiteHeight = common_vendor.ref(0);
  const windowInfo = common_vendor.index.getWindowInfo();
  let menuButton = { top: 0, height: 0 };
  if (typeof common_vendor.index.getMenuButtonBoundingClientRect === "function") {
    menuButton = common_vendor.index.getMenuButtonBoundingClientRect();
  } else {
    menuButton = {
      top: windowInfo.statusBarHeight + 10,
      height: 32
    };
  }
  navigatorHeight.value = windowInfo.statusBarHeight + menuButton.height + (menuButton.top - windowInfo.statusBarHeight) * 2;
  whiteHeight.value = windowInfo.statusBarHeight;
  titleHeight.value = menuButton.height + (menuButton.top - windowInfo.statusBarHeight) * 2;
  return {
    titleHeight,
    navigatorHeight,
    whiteHeight
  };
}
exports.customNavBar = customNavBar;
//# sourceMappingURL=../../.sourcemap/mp-weixin/navbar/customNavBar.js.map
