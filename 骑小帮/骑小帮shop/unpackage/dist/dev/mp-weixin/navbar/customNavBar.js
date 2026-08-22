"use strict";
const common_vendor = require("../common/vendor.js");
function customNavBar() {
  const titleHeight = common_vendor.ref(0);
  const navigatorHeight = common_vendor.ref(0);
  const whiteHeight = common_vendor.ref(0);
  const screenWidth = common_vendor.ref(0);
  const windowInfo = common_vendor.index.getWindowInfo();
  const menuButton = common_vendor.index.getMenuButtonBoundingClientRect();
  navigatorHeight.value = windowInfo.statusBarHeight + menuButton.height + (menuButton.top - windowInfo.statusBarHeight) * 2;
  whiteHeight.value = windowInfo.statusBarHeight;
  titleHeight.value = menuButton.height + (menuButton.top - windowInfo.statusBarHeight) * 2;
  screenWidth.value = windowInfo.screenWidth;
  return {
    titleHeight,
    navigatorHeight,
    whiteHeight,
    screenWidth
  };
}
exports.customNavBar = customNavBar;
//# sourceMappingURL=../../.sourcemap/mp-weixin/navbar/customNavBar.js.map
