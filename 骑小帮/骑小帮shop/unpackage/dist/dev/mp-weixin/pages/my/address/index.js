"use strict";
const common_vendor = require("../../../common/vendor.js");
const service_sys_user = require("../../../service/sys/user.js");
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
  __name: "index",
  setup(__props) {
    let addressLists = common_vendor.ref([]);
    let len = common_vendor.ref(null);
    common_vendor.ref(0);
    let edit = common_vendor.ref(false);
    let userInfo = common_vendor.ref();
    const from = common_vendor.ref();
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const getaddressLists = async () => {
      if (!userInfo.value) {
        common_vendor.index.__f__("log", "at pages/my/address/index.vue:52", "用户信息尚未准备好，等待...");
        return;
      }
      const res = await service_sys_user.addressList({
        uid: userInfo.value.id
      });
      if (res.data.code === "200") {
        addressLists.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/my/address/index.vue:60", addressLists.value);
        len.value = addressLists.value.length;
      } else {
        len.value = 0;
      }
    };
    const editaddress = (item) => {
      edit.value = true;
      common_vendor.index.__f__("log", "at pages/my/address/index.vue:71", item);
      const itemString = encodeURIComponent(JSON.stringify(item));
      common_vendor.index.navigateTo({
        url: `/pages/my/address/addaddress?item=${itemString}&edit=${edit.value}`
      });
    };
    const addAddress = () => {
      common_vendor.index.navigateTo({
        url: `/pages/my/address/addaddress`
      });
    };
    const chooseshouhuoAddr = (id) => {
      const chooseid = common_vendor.ref();
      if (from.value == "order") {
        chooseid.value = id;
        common_vendor.index.__f__("log", "at pages/my/address/index.vue:88", "id", id);
        common_vendor.index.navigateTo({
          url: `/pages/index/tijiaoorder/tijiaoorder?chooseid=${chooseid.value}&from=addrlists`
        });
      } else {
        return;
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
          getaddressLists();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/address/index.vue:110", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/address/index.vue:113", "初始化失败:", error);
      }
    });
    common_vendor.onLoad((options) => {
      common_vendor.index.__f__("log", "at pages/my/address/index.vue:127", options.from);
      common_vendor.index.setStorageSync("from1", options.from);
      from.value = common_vendor.index.getStorageSync("from1");
    });
    const goback = () => {
      if (from.value == "order") {
        common_vendor.index.navigateTo({
          url: "/pages/index/tijiaoorder/tijiaoorder"
        });
      } else {
        common_vendor.index.switchTab({
          url: "/pages/my/index"
        });
      }
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: common_vendor.unref(titleHeight) + "px",
        e: common_vendor.f(common_vendor.unref(addressLists), (item, index, i0) => {
          return {
            a: common_vendor.t(item.name),
            b: common_vendor.t(item.phone),
            c: common_vendor.t(item.province),
            d: common_vendor.t(item.city),
            e: common_vendor.t(item.district),
            f: common_vendor.t(item.place),
            g: common_vendor.o(($event) => chooseshouhuoAddr(item.id), index),
            h: common_vendor.o(($event) => editaddress(item), index),
            i: index
          };
        }),
        f: !common_vendor.unref(len)
      }, !common_vendor.unref(len) ? {} : {}, {
        g: common_vendor.o(($event) => addAddress()),
        h: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-ced6ce11"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/address/index.js.map
