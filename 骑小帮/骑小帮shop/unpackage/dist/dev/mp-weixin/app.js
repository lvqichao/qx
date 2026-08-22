"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const service_sys_user = require("./service/sys/user.js");
const service_sys_service = require("./service/sys/service.js");
const utils_polling = require("./utils/polling.js");
const utils_auth = require("./utils/auth.js");
const uni_modules_uviewPlus_index = require("./uni_modules/uview-plus/index.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/login/index.js";
  "./pages/login/loginpage.js";
  "./pages/login/accountlogin.js";
  "./pages/login/getnewpsd.js";
  "./pages/login/changephone.js";
  "./pages/login/userregister.js";
  "./pages/my/index.js";
  "./pages/my/myinfo.js";
  "./pages/my/myjifen.js";
  "./pages/my/order/order.js";
  "./pages/my/qianbao/qianbao.js";
  "./pages/my/publish/index.js";
  "./pages/my/publish/zhaopublish.js";
  "./pages/my/publish/zhaopindetails.js";
  "./pages/my/publish/addjoblist.js";
  "./pages/my/publish/zupublish.js";
  "./pages/my/publish/addchelist.js";
  "./pages/my/mycheku/index.js";
  "./pages/my/mycheku/addche.js";
  "./pages/my/shangjiaruzhu.js";
  "./pages/my/address/index.js";
  "./pages/my/address/addaddress.js";
  "./pages/help/index.js";
  "./pages/help/helped.js";
  "./pages/index/yuyueshangmen.js";
  "./pages/index/shangjiaDetail.js";
  "./pages/index/yuyueorder.js";
  "./pages/index/jingshop.js";
  "./pages/index/goodsdetails.js";
  "./pages/index/zucheservice.js";
  "./pages/index/linggonghome.js";
  "./pages/publish/publish.js";
  "./pages/news/news.js";
  "./pages/index/morejob.js";
  "./pages/index/tijiaoorder/tijiaoorder.js";
  "./pages/my/jieorder/jieorder.js";
  "./pages/my/jieorder/orderdetail.js";
  "./pages/index/productdetails.js";
  "./pages/my/myshop/index.js";
  "./pages/my/myshop/addproduct.js";
  "./pages/my/myset/index.js";
  "./pages/my/myset/changePhone.js";
  "./pages/my/myset/changepassword.js";
  "./pages/my/productOrder/index.js";
  "./pages/my/productOrder/productorderdetail.js";
  "./pages/index/chooseaddress.js";
  "./pages/my/zhaopinlist.js";
  "./pages/index/allpinpai.js";
  "./pages/index/singlepinpai.js";
  "./pages/index/allgoods.js";
  "./pages/login/servicexieyi.js";
  "./pages/login/yinsizhengce.js";
  "./pages/login/hetong.js";
  "./pages/my/myshop/addcoupon.js";
  "./pages/my/myshop/redpacket.js";
  "./pages/my/myshop/addredpacket.js";
  "./pages/index/allReview.js";
}
const HAS_NEW_POLLING_INTERVAL = 12e4;
const _sfc_main = {
  data() {
    return {};
  },
  globalData: {
    stopPolling: null,
    notificationAudio: null,
    pollingShopId: null,
    lastOrderNotifyKey: "",
    lastOrderNotifyTime: 0,
    lastEnsurePollingTime: 0,
    lastHasNewRequestTime: 0
  },
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.vue:24", "App Launch");
    common_vendor.index.hideLoading();
    this.trySilentLogin();
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:29", "App Show");
    common_vendor.index.hideLoading();
    this.ensurePolling();
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:34", "App Hide");
  },
  methods: {
    async trySilentLogin() {
      const token = common_vendor.index.getStorageSync("token");
      if (token) {
        try {
          await this.easylogin();
        } catch (e) {
          common_vendor.index.__f__("log", "at App.vue:43", "静默登录失败，清除过期token");
          this.stopPolling();
          utils_auth.clearLoginData();
        }
      }
    },
    async easylogin() {
      try {
        const loginRes = await new Promise((resolve, reject) => {
          common_vendor.index.login({
            provider: "weixin",
            success: resolve,
            fail: reject
          });
        });
        const token = common_vendor.index.getStorageSync("token");
        const res = await service_sys_user.tokenLogin({
          token,
          wx_code: loginRes.code,
          identity: 2
        });
        if (res.data.code == "200") {
          if (res.data.token) {
            common_vendor.index.setStorageSync("token", res.data.token);
          }
          common_vendor.index.setStorageSync("userInfo", JSON.stringify(res.data.date));
          this.initPolling(HAS_NEW_POLLING_INTERVAL);
        }
      } catch (err) {
        common_vendor.index.__f__("log", "at App.vue:74", "静默登录失败：", err);
        throw err;
      }
    },
    /**
     * 初始化轮询检查新订单
     */
    ensurePolling() {
      const userInfoStr = common_vendor.index.getStorageSync("userInfo");
      const token = common_vendor.index.getStorageSync("token");
      if (!userInfoStr || !token)
        return;
      const now = Date.now();
      if (now - this.globalData.lastEnsurePollingTime < HAS_NEW_POLLING_INTERVAL)
        return;
      this.globalData.lastEnsurePollingTime = now;
      this.initPolling(HAS_NEW_POLLING_INTERVAL, true);
    },
    initPolling(time, forceCheck = false) {
      const userInfoStr = common_vendor.index.getStorageSync("userInfo");
      const token = common_vendor.index.getStorageSync("token");
      if (!userInfoStr || !token) {
        common_vendor.index.__f__("warn", "at App.vue:95", "登录信息未初始化，跳过轮询启动");
        return;
      }
      const userInfo = JSON.parse(userInfoStr);
      if (!userInfo.id) {
        common_vendor.index.__f__("warn", "at App.vue:101", "用户ID不存在，跳过轮询启动");
        return;
      }
      if (this.globalData.stopPolling && this.globalData.pollingShopId === userInfo.id) {
        if (forceCheck) {
          this.checkNewOrderOnce(userInfo.id);
        }
        return;
      }
      if (this.globalData.stopPolling) {
        this.globalData.stopPolling();
        this.globalData.stopPolling = null;
      }
      this.globalData.pollingShopId = userInfo.id;
      const checkNewOrder = async () => {
        const now = Date.now();
        if (now - this.globalData.lastHasNewRequestTime < HAS_NEW_POLLING_INTERVAL)
          return null;
        this.globalData.lastHasNewRequestTime = now;
        try {
          const response = await service_sys_service.checkhasNew({ shopid: userInfo.id }, { hideLoad: true });
          return response.data;
        } catch (error) {
          common_vendor.index.__f__("error", "at App.vue:128", "检查新订单失败:", error);
          return null;
        }
      };
      const handleSuccess = (data) => {
        this.handleNewOrderNotice(data);
      };
      const handleError = (error) => {
        common_vendor.index.__f__("error", "at App.vue:140", "轮询请求失败:", error);
      };
      this.globalData.stopPolling = utils_polling.pollRequest(checkNewOrder, time, handleSuccess, handleError);
      if (forceCheck) {
        this.checkNewOrderOnce(userInfo.id);
      }
    },
    async checkNewOrderOnce(shopid) {
      const now = Date.now();
      if (now - this.globalData.lastHasNewRequestTime < HAS_NEW_POLLING_INTERVAL)
        return;
      this.globalData.lastHasNewRequestTime = now;
      try {
        const response = await service_sys_service.checkhasNew({ shopid }, { hideLoad: true });
        if (response.data && response.data.code == "200") {
          this.handleNewOrderNotice(response.data);
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at App.vue:159", "前台补查新订单失败:", error);
      }
    },
    handleNewOrderNotice(data) {
      common_vendor.index.__f__("log", "at App.vue:163", data);
      if (!data || !(data.data1 || data.data2 || data.data3))
        return;
      const notifyKey = JSON.stringify({
        data1: data.data1 || "",
        data2: data.data2 || "",
        data3: data.data3 || ""
      });
      const now = Date.now();
      if (this.globalData.lastOrderNotifyKey === notifyKey && now - this.globalData.lastOrderNotifyTime < 5e3) {
        return;
      }
      this.globalData.lastOrderNotifyKey = notifyKey;
      this.globalData.lastOrderNotifyTime = now;
      if (data.data1 || data.data2) {
        common_vendor.index.__f__("log", "at App.vue:179", data.data1, data.data2);
        this.playNotificationSoundjiuyuan();
        this.showOrderFallbackNotice("您有一笔新的救援订单");
      } else if (data.data3) {
        common_vendor.index.__f__("log", "at App.vue:183", data.data3);
        this.playNotificationSoundyuyue();
        this.showOrderFallbackNotice("您有一笔新的预约订单");
      }
    },
    showOrderFallbackNotice(title) {
      common_vendor.index.vibrateLong({ fail: () => {
      } });
      common_vendor.index.showModal({
        title: "订单提醒",
        content: title,
        showCancel: false,
        confirmText: "知道了"
      });
    },
    stopPolling() {
      if (this.globalData.stopPolling) {
        this.globalData.stopPolling();
        this.globalData.stopPolling = null;
      }
      this.globalData.pollingShopId = null;
    },
    playNotificationSound(src, title) {
      const playInnerAudio = () => {
        const audio = common_vendor.index.createInnerAudioContext();
        audio.obeyMuteSwitch = false;
        audio.src = src;
        audio.onEnded(() => {
          audio.destroy();
          if (this.globalData.notificationAudio === audio) {
            this.globalData.notificationAudio = null;
          }
        });
        audio.onError((error) => {
          common_vendor.index.__f__("error", "at App.vue:216", "订单播报失败:", error);
          audio.destroy();
          if (this.globalData.notificationAudio === audio) {
            this.globalData.notificationAudio = null;
          }
        });
        this.globalData.notificationAudio = audio;
        audio.play();
      };
      try {
        const backgroundAudio = common_vendor.index.getBackgroundAudioManager();
        backgroundAudio.title = title;
        backgroundAudio.singer = "骑小帮";
        backgroundAudio.epname = "订单提醒";
        backgroundAudio.onError((error) => {
          common_vendor.index.__f__("error", "at App.vue:232", "后台订单播报失败:", error);
          playInnerAudio();
        });
        backgroundAudio.src = src;
        backgroundAudio.play();
        this.globalData.notificationAudio = backgroundAudio;
        return;
      } catch (error) {
        common_vendor.index.__f__("warn", "at App.vue:240", "后台音频不可用，切换普通音频播报:", error);
      }
      playInnerAudio();
    },
    playNotificationSoundjiuyuan() {
      this.playNotificationSound("/static/video/help.mp4", "您有一笔新的救援订单");
    },
    playNotificationSoundyuyue() {
      this.playNotificationSound("/static/video/yuyue.mp4", "您有一笔新的预约订单");
    }
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  app.use(uni_modules_uviewPlus_index.uviewPlus);
  app.mixin({
    onShow() {
      const appInstance = typeof getApp === "function" && getApp();
      const appVm = appInstance && (appInstance.$vm || appInstance);
      if (appVm && appVm.ensurePolling) {
        appVm.ensurePolling();
      }
    }
  });
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
