"use strict";
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      TabBarList: [
        {
          index: 0,
          name: "首页",
          img: "/static/images/index.png",
          acImg: "/static/images/index-ed.png"
        },
        {
          index: 1,
          name: "发布",
          img: "/static/images/help.png",
          acImg: "/static/images/help-ed.png",
          disabled: true,
          hidden: true
        },
        {
          index: 2,
          name: "救援",
          img: "/static/images/publish.png",
          acImg: "/static/images/publish.png"
        },
        {
          index: 3,
          name: "消息",
          img: "/static/images/info.png",
          acImg: "/static/images/news-ed.png"
        },
        {
          index: 4,
          name: "我的",
          img: "/static/images/my.png",
          acImg: "/static/images/my-ed.png"
        }
      ],
      codeheight: 0,
      isOverall: 0,
      phoneModel: ""
    };
  },
  props: {
    tabBarShow: {
      type: Number,
      default: 0
    }
  },
  mounted() {
    try {
      const res = common_vendor.index.getSystemInfoSync();
      let that = this;
      common_vendor.index.getSystemInfo({
        success(res2) {
          that.codeheight = Math.round(res2.screenHeight);
          that.phoneModel = res2.model;
          if (res2.model.search("iPhone")) {
            that.isOverall = 0;
          } else if (Math.round(res2.screenHeight) > 740) {
            that.isOverall = 1;
          }
        }
      });
    } catch (e) {
    }
  },
  methods: {
    /**
     * @param {Object} item
     * @param {Number} index
     */
    onTabBar(item, index) {
      if (item.hidden)
        return;
      switch (index) {
        case 0:
          common_vendor.index.switchTab({
            url: "/pages/index/index"
          });
          break;
        case 1:
          common_vendor.index.showToast({
            title: "客户端发布功能暂未开放，请前往商家端发布",
            icon: "none"
          });
          break;
        case 2:
          common_vendor.index.switchTab({
            url: "/pages/help/index"
          });
          break;
        case 3:
          common_vendor.index.switchTab({
            url: "/pages/news/news"
          });
          break;
        case 4:
          common_vendor.index.switchTab({
            url: "/pages/my/index"
          });
          break;
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.TabBarList, (item, index, i0) => {
      return common_vendor.e({
        a: !item.hidden
      }, !item.hidden ? {
        b: item.acImg,
        c: $props.tabBarShow === index,
        d: index == 2 ? "40px" : "24px",
        e: index == 2 ? "12px" : "0px",
        f: item.img,
        g: $props.tabBarShow != index,
        h: index == 2 ? "40px" : "24px",
        i: index == 2 ? "12px" : "0px",
        j: common_vendor.t(item.name),
        k: $props.tabBarShow === index ? 1 : "",
        l: index == 2 ? "4px" : "0px"
      } : {}, {
        m: common_vendor.o(($event) => $options.onTabBar(item, index), index),
        n: index == 2 ? "-18px" : "0px",
        o: item.disabled ? 0.45 : 1,
        p: index
      });
    }),
    b: common_vendor.gei(_ctx, "")
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-61f40987"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/cc-myTabbar/components/cc-myTabbar/cc-myTabbar.js.map
