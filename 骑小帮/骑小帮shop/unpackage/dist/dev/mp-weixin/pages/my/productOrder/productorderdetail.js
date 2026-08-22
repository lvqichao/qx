"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_product = require("../../../service/sys/product.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
if (!Array) {
  const _easycom_up_icon2 = common_vendor.resolveComponent("up-icon");
  _easycom_up_icon2();
}
const _easycom_up_icon = () => "../../../uni_modules/uview-plus/components/u-icon/u-icon.js";
if (!Math) {
  _easycom_up_icon();
}
const _sfc_main = {
  __name: "productorderdetail",
  setup(__props) {
    const orderid = common_vendor.ref();
    const userInfo = common_vendor.ref();
    common_vendor.ref();
    const productid = common_vendor.ref();
    const productDetails = common_vendor.ref();
    const trackName = common_vendor.ref("");
    const trackNum = common_vendor.ref("");
    common_vendor.ref();
    common_vendor.ref("");
    common_vendor.ref("");
    common_vendor.ref("无");
    const warranties = common_vendor.ref([]);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const isFahuo = common_vendor.ref(false);
    const fahuosuccess = common_vendor.ref(false);
    const logisticsCompanies = common_vendor.ref([
      { id: 1, name: "顺丰速运" },
      { id: 2, name: "圆通快递" },
      { id: 3, name: "申通快递" },
      { id: 4, name: "韵达快递" },
      { id: 5, name: "中通快递" },
      { id: 6, name: "邮政快递" }
      // 更多物流公司...
    ]);
    const baoxiuItems = common_vendor.ref([{
      baoxiuname: "",
      baoxiuid: "",
      startTime: "",
      endTime: ""
    }]);
    const baoxiuLists = common_vendor.ref([]);
    const addBaoxiuItem = () => {
      baoxiuItems.value.push({
        baoxiuname: "",
        baoxiuid: "",
        startTime: "",
        endTime: ""
      });
    };
    const removeBaoxiuItem = (index) => {
      common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:267", baoxiuItems.value);
      baoxiuItems.value.splice(index, 1);
    };
    const baoxiuPickerChange = (e, index) => {
      const value = parseInt(e.detail.value);
      baoxiuItems.value[index].baoxiuname = baoxiuLists.value[value].name;
      baoxiuItems.value[index].baoxiuid = baoxiuLists.value[value].id;
    };
    const onBusinessStartHoursChange = (e, index) => {
      baoxiuItems.value[index].startTime = e.detail.value;
    };
    const onBusinessEndHoursChange = (e, index) => {
      baoxiuItems.value[index].endTime = e.detail.value;
    };
    const getwarrantyList = async () => {
      const res = await service_sys_product.warrantyList({});
      if (res.data.code == "200") {
        baoxiuLists.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:290", "保修列表", baoxiuLists.value);
      }
    };
    const bindLogisticsPickerChange = (e) => {
      const index = parseInt(e.detail.value);
      trackName.value = logisticsCompanies.value[index].name;
    };
    const getOwnOrder = async () => {
      const res = await service_sys_product.ownOrder({
        uid: userInfo.value.id,
        identity: 2
      });
      if (res.data.code == "200") {
        const allOrderLists = res.data.data;
        productDetails.value = allOrderLists.find((order) => order.id == orderid.value);
        common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:323", "订单详情productDetails", orderid.value, productDetails.value);
        const warrantyIds = String(productDetails.value.warrantyid).split(",");
        const warrantyTimes = productDetails.value.warrantytime ? productDetails.value.warrantytime.split(",") : "";
        warranties.value = warrantyIds.map((id, index) => ({
          warrantyid: parseInt(id, 10),
          // 将字符串形式的ID转换为整数
          warrantytime: warrantyTimes[index]
        }));
        common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:332", "warranties", warranties.value);
        productid.value = productDetails.value.productid;
      }
    };
    const goback = () => {
      common_vendor.index.navigateTo({
        url: "/pages/my/productOrder/index"
      });
    };
    const gofahuo = () => {
      isFahuo.value = true;
    };
    const surefahuo = async () => {
      var _a;
      common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:356", userInfo.value.id, orderid.value);
      common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:357", baoxiuItems.value);
      const warrantyid = baoxiuItems.value.map((item) => item.baoxiuid).join(",");
      const warrantytime = baoxiuItems.value.map((item) => `${item.startTime} 至 ${item.endTime}`).join(",");
      if (((_a = productDetails.value) == null ? void 0 : _a.sendtype) == 2) {
        if (!trackName.value || !trackNum.value) {
          common_vendor.index.showToast({
            title: "请填写快递信息",
            icon: "none"
          });
          return;
        }
      }
      common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:369", warrantyid, warrantytime);
      const res = await service_sys_product.sendProduct({
        shopid: userInfo.value.id,
        order_id: orderid.value,
        track_name: trackName.value,
        //快递名称
        track_num: trackNum.value,
        //快递单号
        warrantyid,
        warrantytime
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:389", "发货成功", res);
        fahuosuccess.value = true;
        common_vendor.index.showToast({
          title: "发货成功",
          icon: "success"
        });
        getOwnOrder();
      }
    };
    common_vendor.onLoad((options) => {
      orderid.value = options.orderid;
    });
    common_vendor.onMounted(() => {
      getwarrantyList();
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
          common_vendor.index.__f__("warn", "at pages/my/productOrder/productorderdetail.vue:429", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/productOrder/productorderdetail.vue:432", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D, _E, _F, _G, _H, _I, _J, _K, _L, _M, _N, _O, _P, _Q, _R, _S, _T, _U, _V, _W, _X, _Y, _Z, __, _$, _aa, _ba, _ca, _da, _ea, _fa, _ga, _ha, _ia, _ja, _ka, _la;
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: ((_a = productDetails.value) == null ? void 0 : _a.refundstate) == 0
      }, ((_b = productDetails.value) == null ? void 0 : _b.refundstate) == 0 ? {
        e: common_vendor.t(((_c = productDetails.value) == null ? void 0 : _c.recetime) ? "交易成功" : ((_d = productDetails.value) == null ? void 0 : _d.state) == 1 ? "用户待支付" : ((_e = productDetails.value) == null ? void 0 : _e.state) == 2 && ((_f = productDetails.value) == null ? void 0 : _f.sendtype) == 2 && !((_g = productDetails.value) == null ? void 0 : _g.sendtime) ? "发货" : ((_h = productDetails.value) == null ? void 0 : _h.state) == 2 && ((_i = productDetails.value) == null ? void 0 : _i.sendtype) == 2 && ((_j = productDetails.value) == null ? void 0 : _j.sendtime) ? "已发货" : ((_k = productDetails.value) == null ? void 0 : _k.state) == 2 && ((_l = productDetails.value) == null ? void 0 : _l.sendtype) == 1 && !productDetails.value.recetime ? "代取件" : "")
      } : {
        f: common_vendor.t(((_m = productDetails.value) == null ? void 0 : _m.refundstate) == 0 && ((_n = productDetails.value) == null ? void 0 : _n.state) == 3 ? "订单已取消" : ((_o = productDetails.value) == null ? void 0 : _o.refundstate) == 1 ? "已退款" : ((_p = productDetails.value) == null ? void 0 : _p.refundstate) == 2 ? "退款中" : "退款不成功")
      }, {
        g: common_vendor.unref(titleHeight) + "px",
        h: ((_q = productDetails.value) == null ? void 0 : _q.sendtype) == 2
      }, ((_r = productDetails.value) == null ? void 0 : _r.sendtype) == 2 ? {
        i: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        j: common_vendor.t((_s = productDetails.value) == null ? void 0 : _s.address)
      } : {}, {
        k: ((_t = productDetails.value) == null ? void 0 : _t.sendtype) == 1
      }, ((_u = productDetails.value) == null ? void 0 : _u.sendtype) == 1 ? {} : {}, {
        l: common_vendor.t((_v = userInfo.value) == null ? void 0 : _v.shop_name),
        m: `${common_vendor.unref(config_config.baseimage)}${(_w = productDetails.value) == null ? void 0 : _w.small_img}`,
        n: common_vendor.t((_x = productDetails.value) == null ? void 0 : _x.name),
        o: common_vendor.t((_y = productDetails.value) == null ? void 0 : _y.price1),
        p: common_vendor.t((_z = productDetails.value) == null ? void 0 : _z.skuname),
        q: common_vendor.t((_A = productDetails.value) == null ? void 0 : _A.number),
        r: common_vendor.t(((_B = productDetails.value) == null ? void 0 : _B.state) == 2 ? `实付款￥${(_C = productDetails.value) == null ? void 0 : _C.price2}` : ((_D = productDetails.value) == null ? void 0 : _D.refundstate) == 0 ? `待支付￥${(_E = productDetails.value) == null ? void 0 : _E.price1}` : ""),
        s: common_vendor.t(((_F = productDetails.value) == null ? void 0 : _F.refundstate) == 0 && ((_G = productDetails.value) == null ? void 0 : _G.state) == 3 ? "已取消订单" : ""),
        t: common_vendor.o(() => {
        }),
        v: common_vendor.s(!((_H = productDetails.value) == null ? void 0 : _H.refundstate) !== 0 || ((_I = productDetails.value) == null ? void 0 : _I.state) !== 3 ? {
          padding: "0px"
        } : {}),
        w: [1, 2, 3].includes((_J = productDetails.value) == null ? void 0 : _J.refundstate)
      }, [1, 2, 3].includes((_K = productDetails.value) == null ? void 0 : _K.refundstate) ? {
        x: common_vendor.t(((_L = productDetails.value) == null ? void 0 : _L.refundstate) == 1 ? "已退款" : ((_M = productDetails.value) == null ? void 0 : _M.refundstate) == 2 ? "退款中" : "拒绝退款")
      } : {}, {
        y: common_vendor.t(((_N = productDetails.value) == null ? void 0 : _N.state) == 2 && ((_O = productDetails.value) == null ? void 0 : _O.sendtype) == 2 && !((_P = productDetails.value) == null ? void 0 : _P.sendtime) ? "去发货" : ""),
        z: ((_Q = productDetails.value) == null ? void 0 : _Q.state) == 2 && ((_R = productDetails.value) == null ? void 0 : _R.refundstate) == 0 && !((_S = productDetails.value) == null ? void 0 : _S.sendtime) && ((_T = productDetails.value) == null ? void 0 : _T.sendtype) == 2 ? 1 : "",
        A: common_vendor.o(gofahuo),
        B: (_U = productDetails.value) == null ? void 0 : _U.paytime
      }, ((_V = productDetails.value) == null ? void 0 : _V.paytime) ? common_vendor.e({
        C: common_vendor.t((_W = productDetails.value) == null ? void 0 : _W.paytime),
        D: (_X = productDetails.value) == null ? void 0 : _X.sendtime
      }, ((_Y = productDetails.value) == null ? void 0 : _Y.sendtime) ? common_vendor.e({
        E: ((_Z = productDetails.value) == null ? void 0 : _Z.sendtype) == 2
      }, ((__ = productDetails.value) == null ? void 0 : __.sendtype) == 2 ? {
        F: common_vendor.t((_$ = productDetails.value) == null ? void 0 : _$.sendtime)
      } : {}, {
        G: (_aa = productDetails.value) == null ? void 0 : _aa.recetime
      }, ((_ba = productDetails.value) == null ? void 0 : _ba.recetime) ? {
        H: common_vendor.t((_ca = productDetails.value) == null ? void 0 : _ca.recetime)
      } : {}, {
        I: ((_da = productDetails.value) == null ? void 0 : _da.sendtype) == 2
      }, ((_ea = productDetails.value) == null ? void 0 : _ea.sendtype) == 2 ? {
        J: common_vendor.t((_fa = productDetails.value) == null ? void 0 : _fa.track_num)
      } : {}, {
        K: common_vendor.f(warranties.value, (item, index, i0) => {
          return {
            a: common_vendor.t(baoxiuLists.value.find((list) => list.id === item.warrantyid).ruler),
            b: common_vendor.t(item.warrantytime),
            c: index
          };
        })
      }) : {}) : {}, {
        L: !((_ga = productDetails.value) == null ? void 0 : _ga.sendtime) && productDetails.value.refundstate == 0
      }, !((_ha = productDetails.value) == null ? void 0 : _ha.sendtime) && productDetails.value.refundstate == 0 ? common_vendor.e({
        M: ((_ia = productDetails.value) == null ? void 0 : _ia.sendtype) == 2 && productDetails.value.price2
      }, ((_ja = productDetails.value) == null ? void 0 : _ja.sendtype) == 2 && productDetails.value.price2 ? {
        N: common_vendor.t(trackName.value ? trackName.value : "请选择物流公司"),
        O: trackName.value ? "#333" : "#999",
        P: common_vendor.p({
          size: "12",
          name: "arrow-right"
        }),
        Q: logisticsCompanies.value,
        R: common_vendor.o(bindLogisticsPickerChange)
      } : {}, {
        S: ((_ka = productDetails.value) == null ? void 0 : _ka.sendtype) == 2 && productDetails.value.price2
      }, ((_la = productDetails.value) == null ? void 0 : _la.sendtype) == 2 && productDetails.value.price2 ? {
        T: trackNum.value,
        U: common_vendor.o(common_vendor.m(($event) => trackNum.value = $event.detail.value, {
          trim: true
        }))
      } : {}, {
        V: common_vendor.p({
          name: "plus",
          color: "#f3ac40",
          size: "12"
        }),
        W: common_vendor.o(addBaoxiuItem),
        X: common_vendor.f(baoxiuItems.value, (item, index, i0) => {
          return {
            a: common_vendor.t(index + 1),
            b: common_vendor.o(($event) => removeBaoxiuItem(index), index),
            c: "a81601cb-3-" + i0,
            d: common_vendor.t(item.baoxiuname ? item.baoxiuname : "请选择保修项目"),
            e: item.baoxiuname ? "#333" : "#999",
            f: "a81601cb-4-" + i0,
            g: common_vendor.o((e) => baoxiuPickerChange(e, index), index),
            h: common_vendor.t(item.startTime || "起始时间"),
            i: "a81601cb-5-" + i0,
            j: item.startTime ? "#333" : "#999",
            k: item.startTime,
            l: common_vendor.o((e) => onBusinessStartHoursChange(e, index), index),
            m: common_vendor.t(item.endTime || "结束时间"),
            n: "a81601cb-6-" + i0,
            o: item.endTime ? "#333" : "#999",
            p: item.endTime,
            q: common_vendor.o((e) => onBusinessEndHoursChange(e, index), index),
            r: index
          };
        }),
        Y: common_vendor.p({
          name: "close",
          color: "#ef4747",
          bold: true,
          size: "12"
        }),
        Z: common_vendor.p({
          size: "13",
          name: "arrow-down"
        }),
        aa: baoxiuLists.value,
        ab: common_vendor.p({
          size: "13",
          name: "arrow-down"
        }),
        ac: common_vendor.p({
          size: "13",
          name: "arrow-down"
        }),
        ad: common_vendor.o(surefahuo)
      }) : {}, {
        ae: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-a81601cb"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/productOrder/productorderdetail.js.map
