"use strict";
const common_vendor = require("../../../common/vendor.js");
const service_sys_user = require("../../../service/sys/user.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
const utils_authGuard = require("../../../utils/authGuard.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_up_modal2 = common_vendor.resolveComponent("up-modal");
  (_easycom_up_icon2 + _easycom_uni_icons2 + _easycom_up_modal2)();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_uni_icons = () => "../../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_up_modal = () => "../../../uni_modules/uview-plus/components/u-modal/u-modal.js";
if (!Math) {
  (_easycom_up_icon + _easycom_uni_icons + _easycom_up_modal)();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const userInfo = common_vendor.ref(null);
    const show = common_vendor.ref(false);
    const showoutlogin = common_vendor.ref(false);
    const clearAuthStorage = () => {
      common_vendor.index.removeStorageSync("token");
      common_vendor.index.removeStorageSync("userInfo");
      common_vendor.index.removeStorageSync("ordercount");
    };
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const modalContent = {
      logout: "确定要退出登录吗？",
      delete: "确定要注销账号吗？此操作不可恢复。"
    };
    const content = common_vendor.ref(modalContent.delete);
    const contentoutlogin = common_vendor.ref(modalContent.logout);
    const setList = common_vendor.ref([
      { url: `/pages/my/myinfo`, text: "个人资料" },
      { url: `/pages/my/myset/changepassword`, text: "修改密码" },
      { url: `/pages/my/myset/changePhone`, text: "更换手机号" },
      { url: `/pages/login/index`, text: "退出登录" },
      { url: `/pages/login/index`, text: "注销账号" }
    ]);
    const outregister = async () => {
      const res = await service_sys_user.userDelete({
        uid: userInfo.value.id,
        identity: 1
      });
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: "账号已注销",
          icon: "none"
        });
        clearAuthStorage();
        userInfo.value = null;
        setTimeout(() => {
          common_vendor.index.reLaunch({
            url: "/pages/index/index"
          });
          show.value = false;
        }, 1e3);
      } else {
        common_vendor.index.showToast({
          title: "注销失败，请稍后重试",
          icon: "none"
        });
      }
    };
    const actionMap = {
      "退出登录": () => showoutlogin.value = true,
      "注销账号": () => show.value = true
    };
    const todetail = (url, text) => {
      if (actionMap[text]) {
        actionMap[text]();
      } else {
        common_vendor.index.navigateTo({
          url: `${url}?from=set`
        });
      }
    };
    const closeModal = (type) => {
      if (type === "logout") {
        showoutlogin.value = false;
      } else if (type === "delete") {
        show.value = false;
      }
    };
    const confirm1 = () => {
      clearAuthStorage();
      userInfo.value = null;
      showoutlogin.value = false;
      common_vendor.index.reLaunch({
        url: "/pages/index/index"
      });
    };
    const cancel1 = () => closeModal("logout");
    const close1 = () => closeModal("logout");
    const confirm2 = () => {
      outregister();
    };
    const cancel2 = () => closeModal("delete");
    const close2 = () => closeModal("delete");
    const goback = () => {
      common_vendor.index.switchTab({
        url: "/pages/my/index"
      });
    };
    common_vendor.onLoad(() => {
      utils_authGuard.ensureLogin();
    });
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/myset/index.vue:154", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: common_vendor.unref(titleHeight) + "px",
        e: common_vendor.f(setList.value, (item, index, i0) => {
          return {
            a: common_vendor.t(item.text),
            b: "bd0c11d1-1-" + i0,
            c: common_vendor.o(($event) => todetail(item.url, item.text), index),
            d: index
          };
        }),
        f: common_vendor.p({
          type: "right",
          size: "15",
          color: "#bebebe"
        }),
        g: common_vendor.o(confirm1),
        h: common_vendor.o(cancel1),
        i: common_vendor.o(close1),
        j: common_vendor.p({
          show: showoutlogin.value,
          content: contentoutlogin.value,
          closeOnClickOverlay: true,
          showCancelButton: true,
          buttonReverse: true,
          contentTextAlign: "center",
          confirmColor: "#F3AC40",
          width: "500rpx"
        }),
        k: common_vendor.o(confirm2),
        l: common_vendor.o(cancel2),
        m: common_vendor.o(close2),
        n: common_vendor.p({
          show: show.value,
          content: content.value,
          closeOnClickOverlay: true,
          showCancelButton: true,
          buttonReverse: true,
          contentTextAlign: "center",
          confirmColor: "#F3AC40",
          width: "500rpx"
        }),
        o: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-bd0c11d1"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/myset/index.js.map
