"use strict";
const common_vendor = require("../../../common/vendor.js");
const service_sys_product = require("../../../service/sys/product.js");
const config_config = require("../../../config/config.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  const _easycom_up_tabs2 = common_vendor.resolveComponent("up-tabs");
  (_easycom_up_icon2 + _easycom_up_tabs2)();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
const _easycom_up_tabs = () => "../../../uni_modules/uview-plus/components/u-tabs/u-tabs.js";
if (!Math) {
  (_easycom_up_icon + _easycom_up_tabs)();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const currentIndex = common_vendor.ref(0);
    const two = common_vendor.ref([]);
    const three = common_vendor.ref([]);
    const four = common_vendor.ref([]);
    const five = common_vendor.ref([]);
    const six = common_vendor.ref([]);
    const allOrderLists = common_vendor.ref([]);
    const orderlists = common_vendor.ref([]);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const list2 = common_vendor.ref([
      {
        name: "全部"
      },
      {
        name: "待付款",
        badge: { value: common_vendor.computed(() => two.value.length) }
      },
      {
        name: "待发货",
        badge: { value: common_vendor.computed(() => three.value.length) }
      },
      {
        name: "待收货",
        badge: { value: common_vendor.computed(() => four.value.length) }
      },
      {
        name: "待自提",
        badge: { value: common_vendor.computed(() => five.value.length) }
      },
      {
        name: "退款/售后",
        badge: { value: common_vendor.computed(() => six.value.length) }
      }
      // { name: '退款/售后' },  
    ]);
    const getOwnOrder = async () => {
      const res = await service_sys_product.ownOrder({
        uid: userInfo.value.id,
        identity: 1
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/productOrder/index.vue:129", "订单列表", res);
        allOrderLists.value = res.data.data;
        orderlists.value = allOrderLists.value;
        two.value = allOrderLists.value.filter((item) => item.state == 1 && item.refundstate == 0);
        three.value = allOrderLists.value.filter((item) => item.state === 2 && item.sendtype == 2 && !item.sendtime && item.refundstate == 0);
        four.value = allOrderLists.value.filter((item) => item.state === 2 && item.sendtime && !item.recetime && item.refundstate == 0);
        five.value = allOrderLists.value.filter((item) => item.state === 2 && item.sendtype == 1 && !item.recetime && item.refundstate == 0 && !item.recetime);
        six.value = allOrderLists.value.filter((item) => item.state === 2 && item.refundstate == 2);
      }
    };
    const changeNav = async (e) => {
      currentIndex.value = e.index;
      if (currentIndex.value == 0) {
        orderlists.value = allOrderLists.value;
      } else if (currentIndex.value == 1) {
        orderlists.value = allOrderLists.value.filter((item) => item.state == 1 && item.refundstate == 0);
      } else if (currentIndex.value == 2) {
        orderlists.value = allOrderLists.value.filter((item) => item.state === 2 && item.sendtype == 2 && !item.sendtime && item.refundstate == 0);
      } else if (currentIndex.value == 3) {
        orderlists.value = allOrderLists.value.filter((item) => item.state === 2 && item.sendtime && !item.recetime && item.refundstate == 0);
      } else if (currentIndex.value == 4) {
        orderlists.value = allOrderLists.value.filter((item) => item.state === 2 && item.sendtype == 1 && !item.recetime && item.refundstate == 0 && !item.recetime);
      } else if (currentIndex.value == 5) {
        orderlists.value = allOrderLists.value.filter((item) => item.state === 2 && item.refundstate == 2);
      }
    };
    const changeTime = (timeStr) => {
      if (!timeStr || typeof timeStr !== "string") {
        common_vendor.index.__f__("error", "at pages/my/productOrder/index.vue:176", "Invalid input: timeStr must be a valid string");
        return "";
      }
      return timeStr.replace(/-/g, "/").replace("T", " ").split(".")[0];
    };
    const sortedJobLists = common_vendor.computed(() => {
      return orderlists.value.slice().sort((a, b) => {
        const timeA = a.paytime ? changeTime(a.paytime) : changeTime(a.addtime);
        const timeB = b.paytime ? changeTime(b.paytime) : changeTime(b.addtime);
        const dateA = new Date(timeA).getTime();
        const dateB = new Date(timeB).getTime();
        return dateB - dateA;
      });
    });
    const goback = () => {
      common_vendor.index.switchTab({
        url: "/pages/my/index"
      });
    };
    const toOrderdetail = (id) => {
      common_vendor.index.navigateTo({
        url: `/pages/my/productOrder/productorderdetail?orderid=${id}`
      });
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
          getOwnOrder();
        } else {
          common_vendor.index.__f__("warn", "at pages/my/productOrder/index.vue:219", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/productOrder/index.vue:222", "初始化失败:", error);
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
        e: common_vendor.o(changeNav),
        f: common_vendor.p({
          list: list2.value,
          lineWidth: "80",
          lineColor: "#F3AC40",
          activeStyle: {
            color: "#303133",
            fontWeight: "bold",
            transform: "scale(1.05)"
          },
          inactiveStyle: {
            color: "#606266",
            transform: "scale(1)"
          },
          itemStyle: "text-align:center; padding-left: 20px; padding-right: 20px; height: 50px;width:80px"
        }),
        g: common_vendor.f(sortedJobLists.value, (item, index, i0) => {
          return common_vendor.e({
            a: common_vendor.t(item == null ? void 0 : item.shop_name),
            b: item.refundstate == 0
          }, item.refundstate == 0 ? {
            c: common_vendor.t((item == null ? void 0 : item.recetime) ? "交易成功" : item.state == 1 ? "待支付" : item.state == 2 && !item.sendtime && item.sendtype == 2 ? "下单成功，待卖家发货" : item.sendtime ? "卖家已发货" : item.state == 2 && item.sendtype == 1 && !item.recetime ? "代取件" : "")
          } : {}, {
            d: `${common_vendor.unref(config_config.baseimage)}${item == null ? void 0 : item.small_img}`,
            e: common_vendor.t(item == null ? void 0 : item.name),
            f: common_vendor.t(item.price1),
            g: common_vendor.t(item == null ? void 0 : item.skuname),
            h: common_vendor.t(item.number),
            i: common_vendor.t((item == null ? void 0 : item.state) == 2 ? `实付款￥${item == null ? void 0 : item.price2}` : (item == null ? void 0 : item.refundstate) == 0 ? `待支付￥${item == null ? void 0 : item.price1}` : ""),
            j: common_vendor.t((item == null ? void 0 : item.refundstate) == 0 && (item == null ? void 0 : item.state) == 3 ? "已取消订单" : ""),
            k: common_vendor.s((item == null ? void 0 : item.refundstate) !== 0 || (item == null ? void 0 : item.state) !== 3 ? {
              padding: "0px"
            } : {}),
            l: [1, 2, 3].includes(item == null ? void 0 : item.refundstate)
          }, [1, 2, 3].includes(item == null ? void 0 : item.refundstate) ? {
            m: common_vendor.t((item == null ? void 0 : item.refundstate) == 1 ? "已退款" : (item == null ? void 0 : item.refundstate) == 2 ? "退款中" : "商家拒绝退款"),
            n: common_vendor.s(![1, 2, 3].includes(item == null ? void 0 : item.refundstate) ? {
              padding: "0px"
            } : {})
          } : {}, {
            o: (item == null ? void 0 : item.refundstate) == 0
          }, (item == null ? void 0 : item.refundstate) == 0 ? {
            p: common_vendor.t((item == null ? void 0 : item.recetime) ? "交易成功" : (item == null ? void 0 : item.state) == 1 ? "待支付" : (item == null ? void 0 : item.state) == 2 && !(item == null ? void 0 : item.sendtime) && (item == null ? void 0 : item.sendtype) == 2 ? "待发货" : (item == null ? void 0 : item.sendtime) ? "确认收货" : (item == null ? void 0 : item.state) == 2 && (item == null ? void 0 : item.sendtype) == 1 && !(item == null ? void 0 : item.recetime) ? "去取件" : ""),
            q: common_vendor.o((...args) => _ctx.sureShouHuoOrzhi && _ctx.sureShouHuoOrzhi(...args), index),
            r: common_vendor.s((item == null ? void 0 : item.state) == 3 ? {
              padding: "0px"
            } : {})
          } : {}, {
            s: item == null ? void 0 : item.recetime
          }, (item == null ? void 0 : item.recetime) ? {
            t: common_vendor.o((...args) => _ctx.toreview && _ctx.toreview(...args), index)
          } : {}, {
            v: index,
            w: common_vendor.o(($event) => toOrderdetail(item.id), index)
          });
        }),
        h: `calc(100vh - ${common_vendor.unref(titleHeight) + common_vendor.unref(whiteHeight) + 50}px)`,
        i: common_vendor.o((...args) => _ctx.loadMore && _ctx.loadMore(...args)),
        j: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-71f9284c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/productOrder/index.js.map
