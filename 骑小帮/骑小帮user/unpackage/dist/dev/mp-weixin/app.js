"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const service_sys_user = require("./service/sys/user.js");
const uni_modules_uviewPlus_index = require("./uni_modules/uview-plus/index.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/login/index.js";
  "./pages/login/loginpage.js";
  "./pages/login/getnewpsd.js";
  "./pages/login/changephone.js";
  "./pages/login/userregister.js";
  "./pages/my/index.js";
  "./pages/my/myinfo.js";
  "./pages/my/myjifen.js";
  "./pages/my/order/order.js";
  "./pages/my/publish/index.js";
  "./pages/my/publish/zhaopublish.js";
  "./pages/my/publish/zhaopindetails.js";
  "./pages/my/publish/addjoblist.js";
  "./pages/my/publish/zupublish.js";
  "./pages/my/publish/addchelist.js";
  "./pages/my/mycheku/index.js";
  "./pages/my/mycheku/addche.js";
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
  "./pages/my/mycertify/mycertify.js";
  "./pages/my/order/orderdetail.js";
  "./pages/index/productdetails.js";
  "./pages/my/myshop/myshop.js";
  "./pages/my/myshop/index.js";
  "./pages/my/myset/index.js";
  "./pages/my/myset/changepassword.js";
  "./pages/my/myset/changePhone.js";
  "./pages/my/productOrder/index.js";
  "./pages/my/productOrder/productorderdetail.js";
  "./pages/publish/chooseaddress.js";
  "./pages/my/zhaopinlist.js";
  "./pages/index/allpinpai.js";
  "./pages/index/singlepinpai.js";
  "./pages/index/allgoods.js";
  "./pages/login/servicexieyi.js";
  "./pages/login/yinsizhengce.js";
  "./pages/my/productOrder/review.js";
  "./pages/index/allReview.js";
  "./pages/index/coupon.js";
  "./pages/index/redpacket.js";
  "./pages/my/redpacket/redpacket.js";
}
const clearAuthStorage = () => {
  common_vendor.index.removeStorageSync("token");
  common_vendor.index.removeStorageSync("userInfo");
  common_vendor.index.removeStorageSync("ordercount");
};
const _sfc_main = {
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.vue:12", "App Launch");
    this.checkLoginStatus();
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:16", "App Show");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:19", "App Hide");
  },
  methods: {
    async checkLoginStatus() {
      const token = common_vendor.index.getStorageSync("token");
      if (!token) {
        clearAuthStorage();
        return;
      }
      try {
        await this.easylogin();
      } catch (error) {
        clearAuthStorage();
        common_vendor.index.__f__("log", "at App.vue:32", "登录状态已失效，已切换为游客模式", error);
      }
    },
    async easylogin() {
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
        identity: 1
      }, {
        hideLoad: true,
        hideErrorToast: true,
        hideAutoRedirect: true
      });
      if (String(res.data.code) !== "200" || !res.data.date) {
        throw new Error(res.data.msg || "登录状态已失效");
      }
      common_vendor.index.setStorageSync("userInfo", JSON.stringify(res.data.date));
    }
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  app.use(uni_modules_uviewPlus_index.uviewPlus);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
