// navbar/customNavBar.js
import { ref } from "vue";

export default function customNavBar() {
  const titleHeight = ref(0);
  const navigatorHeight = ref(0);
  const whiteHeight = ref(0);
  const screenWidth = ref(0);

  // 平台判断
  // #ifdef MP-WEIXIN || MP-QQ
  const windowInfo = uni.getWindowInfo();
  const menuButton = uni.getMenuButtonBoundingClientRect();

  navigatorHeight.value =
    windowInfo.statusBarHeight +
    menuButton.height +
    (menuButton.top - windowInfo.statusBarHeight) * 2;
  whiteHeight.value = windowInfo.statusBarHeight;
  titleHeight.value =
    menuButton.height + (menuButton.top - windowInfo.statusBarHeight) * 2;
  screenWidth.value = windowInfo.screenWidth;
  // #endif

  // #ifndef MP-WEIXIN
  // 非小程序平台的默认值
  navigatorHeight.value = 44;
  whiteHeight.value = 20;
  titleHeight.value = 44;
  screenWidth.value = 375;
  // #endif

  return {
    titleHeight,
    navigatorHeight,
    whiteHeight,
    screenWidth
  };
}