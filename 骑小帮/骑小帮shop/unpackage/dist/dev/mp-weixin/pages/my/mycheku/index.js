"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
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
    let allChe = common_vendor.ref([]);
    const types = common_vendor.ref(["电动车", "摩托车"]);
    const brands = common_vendor.ref(["雅迪", "五星钻豹", "小刀"]);
    const userInfo = common_vendor.ref(null);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const toAddChe = () => {
      common_vendor.index.navigateTo({
        url: "/pages/my/mycheku/addche"
      });
    };
    const goback = () => {
      common_vendor.index.switchTab({
        url: "/pages/my/index"
      });
    };
    const editche = (index) => {
      common_vendor.index.__f__("log", "at pages/my/mycheku/index.vue:68", allChe.value[index]);
      const cycleid = allChe.value[index].id;
      common_vendor.index.__f__("log", "at pages/my/mycheku/index.vue:70", cycleid);
      common_vendor.index.navigateTo({
        url: `/pages/my/mycheku/addche?edit=true&cycleid=${cycleid}`
      });
    };
    const CycleList = async () => {
      const res = await service_sys_user.getCycleList({
        uid: userInfo.value.id
      });
      if (res.data.code == "200") {
        allChe.value = res.data.data;
      } else {
        common_vendor.index.showToast({
          title: res.data.msg || "加载失败，请重试",
          icon: "none"
        });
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
          CycleList();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/mycheku/index.vue:103", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/mycheku/index.vue:106", "初始化失败:", error);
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
        e: `${common_vendor.unref(config_config.baseimg)}/add.png`,
        f: common_vendor.o(toAddChe),
        g: common_vendor.unref(whiteHeight) + common_vendor.unref(titleHeight) + "px",
        h: common_vendor.f(common_vendor.unref(allChe), (item, index, i0) => {
          return {
            a: item.img,
            b: common_vendor.t(types.value[parseInt(item.type, 10) - 1]),
            c: common_vendor.t(item.name),
            d: common_vendor.t(item.number),
            e: common_vendor.t(brands.value[parseInt(item.brandid, 10) - 1]),
            f: index,
            g: common_vendor.o(($event) => editche(index), index)
          };
        }),
        i: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-f6d74b41"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/mycheku/index.js.map
