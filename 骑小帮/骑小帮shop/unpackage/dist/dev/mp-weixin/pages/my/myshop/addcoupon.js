"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_shop = require("../../../service/sys/shop.js");
if (!Array) {
  const _easycom_up_datetime_picker2 = common_vendor.resolveComponent("up-datetime-picker");
  _easycom_up_datetime_picker2();
}
const _easycom_up_datetime_picker = () => "../../../uni_modules/uview-plus/components/u-datetime-picker/u-datetime-picker.js";
if (!Math) {
  _easycom_up_datetime_picker();
}
const _sfc_main = {
  __name: "addcoupon",
  setup(__props) {
    const name = common_vendor.ref();
    const des = common_vendor.ref();
    const count = common_vendor.ref();
    const show = common_vendor.ref(false);
    const guoqitime = common_vendor.ref("请选择过期时间");
    const nowTime = common_vendor.ref((/* @__PURE__ */ new Date()).getTime());
    const minMoney = common_vendor.ref();
    const youMoney = common_vendor.ref();
    const userInfo = common_vendor.ref();
    const chooseguoqiTime = () => {
      show.value = true;
    };
    const closeTime = () => {
      show.value = false;
    };
    const confirmTime = (e) => {
      common_vendor.index.__f__("log", "at pages/my/myshop/addcoupon.vue:68", e);
      guoqitime.value = formatDateTime(e.value);
      common_vendor.index.__f__("log", "at pages/my/myshop/addcoupon.vue:70", guoqitime.value);
      show.value = false;
    };
    const cancelTime = () => {
      show.value = false;
    };
    function formatDateTime(timestamp) {
      const date = new Date(timestamp);
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
    }
    const submit = async () => {
      if (!name.value || !count.value || !guoqitime.value || !minMoney.value || !youMoney.value) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      const res = await service_sys_shop.shopCoupon({
        shopid: userInfo.value.id,
        name: name.value,
        des: des.value,
        count: count.value,
        overdate: guoqitime.value,
        min_price: minMoney.value,
        dis_number: youMoney.value,
        red_type: 0
      });
      if (res.data.code == "200") {
        common_vendor.index.navigateBack();
      }
    };
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        if (userInfo.value) {
        } else {
          common_vendor.index.__f__("warn", "at pages/my/myshop/addcoupon.vue:114", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myshop/addcoupon.vue:117", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      return {
        a: name.value,
        b: common_vendor.o(($event) => name.value = $event.detail.value),
        c: des.value,
        d: common_vendor.o(($event) => des.value = $event.detail.value),
        e: count.value,
        f: common_vendor.o(common_vendor.m(($event) => count.value = $event.detail.value, {
          trim: true
        })),
        g: common_vendor.o(closeTime),
        h: common_vendor.o(cancelTime),
        i: common_vendor.o(confirmTime),
        j: common_vendor.o(($event) => guoqitime.value = $event),
        k: common_vendor.p({
          show: show.value,
          minDate: nowTime.value,
          mode: "datetime",
          confirmColor: "#07c160",
          closeOnClickOverlay: true,
          modelValue: guoqitime.value
        }),
        l: common_vendor.t(guoqitime.value),
        m: guoqitime.value === "请选择过期时间" ? "#999" : "#000",
        n: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        o: common_vendor.o(chooseguoqiTime),
        p: minMoney.value,
        q: common_vendor.o(common_vendor.m(($event) => minMoney.value = $event.detail.value, {
          trim: true
        })),
        r: youMoney.value,
        s: common_vendor.o(common_vendor.m(($event) => youMoney.value = $event.detail.value, {
          trim: true
        })),
        t: common_vendor.o(submit),
        v: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-02f1d961"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/myshop/addcoupon.js.map
