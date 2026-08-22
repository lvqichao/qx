// navbar/customNavBar.js
import { ref } from 'vue';

export default function customNavBar() {
  const titleHeight = ref(0);
  const navigatorHeight = ref(0);
  const whiteHeight = ref(0);

  const windowInfo = uni.getWindowInfo();

  let menuButton = { top: 0, height: 0 };

  // 判断平台是否支持 getMenuButtonBoundingClientRect
  if (typeof uni.getMenuButtonBoundingClientRect === 'function') {
    menuButton = uni.getMenuButtonBoundingClientRect();
  } else {
    // 非小程序平台给个默认值或兼容处理
    menuButton = {
      top: windowInfo.statusBarHeight + 10,
      height: 32,
    };
  }

  navigatorHeight.value =
    windowInfo.statusBarHeight +
    menuButton.height +
    (menuButton.top - windowInfo.statusBarHeight) * 2;

  whiteHeight.value = windowInfo.statusBarHeight;
  titleHeight.value =
    menuButton.height +
    (menuButton.top - windowInfo.statusBarHeight) * 2;

  return {
    titleHeight,
    navigatorHeight,
    whiteHeight,
  };
}