"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const _sfc_main = {
  __name: "myjifen",
  setup(__props) {
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    let jifendetails = common_vendor.ref([
      {
        where: "租车积分",
        much: 40,
        time: "2024-11-21 10:41:16",
        type: "add"
      },
      {
        where: "租车积分",
        much: 40,
        time: "2024-11-21 10:41:16",
        type: "add"
      },
      {
        where: "租车积分",
        much: 20,
        time: "2024-11-21 10:41:16",
        type: "reduce"
      },
      {
        where: "租车积分",
        much: 40,
        time: "2024-11-21 10:41:16",
        type: "add"
      },
      {
        where: "租车积分",
        much: 40,
        time: "2024-11-21 10:41:16",
        type: "reduce"
      },
      {
        where: "租车积分",
        much: 40,
        time: "2024-11-21 10:41:16",
        type: "add"
      }
    ]);
    const goback = () => {
      common_vendor.index.switchTab({
        url: "/pages/my/index"
      });
    };
    const totalPoints = common_vendor.computed(() => {
      return jifendetails.value.reduce((acc, item) => {
        if (item.type === "add") {
          return acc + item.much;
        } else if (item.type === "reduce") {
          return acc - Math.abs(item.much);
        }
        return acc;
      }, 0);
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
        e: `${common_vendor.unref(config_config.baseimg)}/jifen.png`,
        f: common_vendor.t(totalPoints.value),
        g: common_vendor.f(common_vendor.unref(jifendetails), (item, index, i0) => {
          return common_vendor.e({
            a: common_vendor.t(item.where),
            b: common_vendor.t(item.time),
            c: item.type == "add"
          }, item.type == "add" ? {} : {}, {
            d: item.type == "reduce"
          }, item.type == "reduce" ? {} : {}, {
            e: common_vendor.t(item.much),
            f: common_vendor.n(item.type == "add" ? "add-y" : "reduce-r"),
            g: index
          });
        }),
        h: common_vendor.gei(_ctx, "")
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/myjifen.js.map
