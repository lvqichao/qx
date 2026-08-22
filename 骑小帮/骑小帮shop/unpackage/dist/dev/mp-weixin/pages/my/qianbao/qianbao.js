"use strict";
const common_vendor = require("../../../common/vendor.js");
const service_sys_pay = require("../../../service/sys/pay.js");
const service_sys_shop = require("../../../service/sys/shop.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
const utils_auth = require("../../../utils/auth.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const _sfc_main = {
  __name: "qianbao",
  setup(__props) {
    let tiMoney = common_vendor.ref();
    common_vendor.ref(null);
    const userInfo = common_vendor.ref();
    const money = common_vendor.ref();
    const walletInfo = common_vendor.ref({});
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const withdrawRules = common_vendor.computed(() => {
      const rule = walletInfo.value.withdraw_rule || walletInfo.value.withdrawRule || walletInfo.value.rule || "";
      if (Array.isArray(rule)) {
        return rule.filter((item) => String(item || "").trim()).map((item) => String(item));
      }
      return String(rule || "").split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
    });
    const goback = () => {
      common_vendor.index.__f__("log", "at pages/my/qianbao/qianbao.vue:129", "111");
      common_vendor.index.switchTab({
        url: "/pages/my/index"
      });
    };
    const allTiXian = () => {
      tiMoney.value = money.value;
    };
    const tixian = async () => {
      common_vendor.index.__f__("log", "at pages/my/qianbao/qianbao.vue:139", tiMoney.value);
      common_vendor.index.__f__("log", "at pages/my/qianbao/qianbao.vue:140", isNaN(parseFloat(tiMoney.value)));
      if (isNaN(parseFloat(tiMoney.value)) || parseFloat(tiMoney.value) <= 0) {
        common_vendor.index.showToast({
          title: "请输入正确金额",
          icon: "none"
        });
        return;
      }
      if (parseFloat(tiMoney.value) > money.value) {
        common_vendor.index.showToast({
          title: "超出余额",
          icon: "none"
        });
        return;
      }
      try {
        const res = await service_sys_pay.wxGetmoney({
          shopid: userInfo.value.id,
          money: tiMoney.value * 100
        });
        common_vendor.index.__f__("log", "at pages/my/qianbao/qianbao.vue:160", "发起提现", res);
        if (res.data.code == "200") {
          const result = res.data.data || {};
          const transferBillNo = result.transfer_bill_no || result.out_bill_no;
          if (result.state === "WAIT_USER_CONFIRM") {
            if (!result.package) {
              common_vendor.index.showToast({
                title: "未获取到提现确认凭证，请稍后重试",
                icon: "none"
              });
              return;
            }
            common_vendor.wx$1.requestMerchantTransfer({
              mchId: result.mchid,
              appId: result.appid,
              outBillNo: result.out_bill_no,
              transferBillNo,
              package: result.package,
              success: (resti) => {
                common_vendor.index.__f__("log", "at pages/my/qianbao/qianbao.vue:179", "merchant transfer success:", res, resti);
                getshopWalletInfo();
                tiMoney.value = "";
              },
              fail: (reserr) => {
                common_vendor.index.__f__("log", "at pages/my/qianbao/qianbao.vue:184", "merchant transfer fail", reserr);
                common_vendor.index.showToast({
                  title: (reserr == null ? void 0 : reserr.errMsg) || "提现确认失败，请重试",
                  icon: "none"
                });
              }
            });
          } else {
            common_vendor.index.showToast({
              title: res.data.msg || "提现申请已提交",
              icon: "none"
            });
            getshopWalletInfo();
            tiMoney.value = "";
          }
        }
      } catch (error) {
        common_vendor.index.__f__("log", "at pages/my/qianbao/qianbao.vue:201", "发起提现失败", error);
      }
    };
    const getshopWalletInfo = async () => {
      const res = await service_sys_shop.shopWallet({
        shopid: userInfo.value.id
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/qianbao/qianbao.vue:209", "钱包信息", res);
        walletInfo.value = res.data.data;
        money.value = parseFloat(walletInfo.value.money.money);
      }
    };
    common_vendor.onMounted(async () => {
      if (!await utils_auth.requireLogin())
        return;
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
          getshopWalletInfo();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/qianbao/qianbao.vue:231", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/qianbao/qianbao.vue:234", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#fff",
          name: "arrow-left"
        }),
        d: common_vendor.unref(titleHeight) + "px",
        e: common_vendor.t(money.value.toFixed(2)),
        f: common_vendor.unref(tiMoney),
        g: common_vendor.o(($event) => common_vendor.isRef(tiMoney) ? tiMoney.value = $event.detail.value : tiMoney = $event.detail.value),
        h: common_vendor.o(allTiXian),
        i: common_vendor.t((_a = walletInfo.value.money) == null ? void 0 : _a.today_income.toFixed(2)),
        j: common_vendor.t((_b = walletInfo.value.money) == null ? void 0 : _b.total_income.toFixed(2)),
        k: common_vendor.t(Number((_c = walletInfo.value.money) == null ? void 0 : _c.money).toFixed(2)),
        l: common_vendor.t((_d = walletInfo.value.serve) == null ? void 0 : _d.today_order.toFixed(2)),
        m: common_vendor.t((_e = walletInfo.value.serve) == null ? void 0 : _e.today_income.toFixed(2)),
        n: common_vendor.t((_f = walletInfo.value.serve) == null ? void 0 : _f.total_order.toFixed(2)),
        o: common_vendor.t((_g = walletInfo.value.serve) == null ? void 0 : _g.total_income.toFixed(2)),
        p: common_vendor.t((_h = walletInfo.value.product) == null ? void 0 : _h.today_order.toFixed(2)),
        q: common_vendor.t((_i = walletInfo.value.product) == null ? void 0 : _i.today_income.toFixed(2)),
        r: common_vendor.t((_j = walletInfo.value.product) == null ? void 0 : _j.total_order.toFixed(2)),
        s: common_vendor.t((_k = walletInfo.value.product) == null ? void 0 : _k.total_income.toFixed(2)),
        t: withdrawRules.value.length
      }, withdrawRules.value.length ? {
        v: common_vendor.f(withdrawRules.value, (item, index, i0) => {
          return {
            a: common_vendor.t(index + 1),
            b: common_vendor.t(item),
            c: index
          };
        })
      } : {}, {
        w: common_vendor.o(tixian),
        x: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-c058761c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/qianbao/qianbao.js.map
