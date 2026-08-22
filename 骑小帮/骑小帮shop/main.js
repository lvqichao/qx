import App from './App'
import uviewPlus from '@/uni_modules/uview-plus'
// import { startPolling } from './utils/polling';

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
// 启动轮询（可根据需要控制时机）
// app.config.globalProperties.$polling = startPolling(5000); // 每5秒轮询
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  app.use(uviewPlus)
  app.mixin({
    onShow() {
      const appInstance = typeof getApp === 'function' && getApp()
      const appVm = appInstance && (appInstance.$vm || appInstance)
      if (appVm && appVm.ensurePolling) {
        appVm.ensurePolling()
      }
    }
  })
  return {
    app
  }
}
// #endif