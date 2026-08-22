"use strict";
const common_vendor = require("../../../common/vendor.js");
const config_config = require("../../../config/config.js");
const service_sys_product = require("../../../service/sys/product.js");
const service_sys_shop = require("../../../service/sys/shop.js");
const service_sys_pay = require("../../../service/sys/pay.js");
const service_sys_redpacket = require("../../../service/sys/redpacket.js");
const navbar_customNavBar = require("../../../navbar/customNavBar.js");
const utils_authGuard = require("../../../utils/authGuard.js");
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
    const shopid = common_vendor.ref();
    const productid = common_vendor.ref();
    const productDetails = common_vendor.ref();
    const shopinformation = common_vendor.ref();
    const baoxiuLists = common_vendor.ref([]);
    common_vendor.ref("无");
    const warranties = common_vendor.ref([]);
    const usablePackets = common_vendor.ref([]);
    const selectedPacket = common_vendor.ref(null);
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    const getOwnOrder = async () => {
      const res = await service_sys_product.ownOrder({
        uid: userInfo.value.id,
        identity: 1
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:132", "订单列表", res);
        const allOrderLists = res.data.data;
        productDetails.value = allOrderLists.find((order) => order.id == orderid.value);
        common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:135", "订单详情", productDetails.value);
        if (productDetails.value.warrantyid) {
          getwarrantyList();
        }
        const warrantyIds = String(productDetails.value.warrantyid).split(",");
        const warrantyTimes = productDetails.value.warrantytime ? productDetails.value.warrantytime.split(",") : "";
        warranties.value = warrantyIds.map((id, index) => ({
          warrantyid: parseInt(id, 10),
          // 将字符串形式的ID转换为整数
          warrantytime: warrantyTimes[index]
        }));
        common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:147", "warranties", warranties.value);
        shopid.value = productDetails.value.shopid;
        productid.value = productDetails.value.productid;
        getshopInfo(shopid.value);
        if ((productDetails.value.state ?? 0) == 1) {
          loadUsablePackets();
        }
      }
    };
    const loadUsablePackets = async () => {
      var _a, _b, _c;
      if (!((_a = userInfo.value) == null ? void 0 : _a.id) || !shopid.value || !productid.value)
        return;
      const price1 = Number(((_b = productDetails.value) == null ? void 0 : _b.price1) || 0);
      if (price1 <= 0)
        return;
      const res = await service_sys_redpacket.redpacketUsable({
        uid: userInfo.value.id,
        shopid: shopid.value,
        price: price1,
        order_type: 2,
        use_id: productid.value
      });
      usablePackets.value = (((_c = res == null ? void 0 : res.data) == null ? void 0 : _c.code) == "200" ? res.data.data.platform : []) || [];
      if (selectedPacket.value) {
        const still = usablePackets.value.find((item) => Number(item.id) === Number(selectedPacket.value.id));
        selectedPacket.value = still ? { ...still } : null;
      }
    };
    const choosePacket = async () => {
      if (!usablePackets.value.length) {
        common_vendor.index.showToast({ title: "暂无可用红包", icon: "none" });
        return;
      }
      const options = usablePackets.value.map((item) => `¥${item.amount} ${item.name}`);
      options.unshift("不使用红包");
      const index = await new Promise((resolve) => {
        common_vendor.index.showActionSheet({
          itemList: options,
          success: (r) => resolve(r.tapIndex),
          fail: () => resolve(-1)
        });
      });
      if (index === -1)
        return;
      if (index === 0) {
        selectedPacket.value = null;
        return;
      }
      selectedPacket.value = { ...usablePackets.value[index - 1] };
    };
    const getwarrantyList = async () => {
      const res = await service_sys_product.warrantyList({});
      if (res.data.code == "200") {
        baoxiuLists.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:198", "保修列表", baoxiuLists.value, productDetails.value.warrantyid);
      }
    };
    const makePhone = async (phone) => {
      if (!await utils_authGuard.ensureLogin())
        return;
      common_vendor.index.makePhoneCall({
        phoneNumber: shopinformation.value.contact_phone
      });
    };
    const getshopInfo = async (shopid2) => {
      const res = await service_sys_shop.shopInfo({
        shopid: shopid2,
        longitude: "",
        latitude: ""
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:219", "商家详情", res.data.data);
        shopinformation.value = res.data.data;
      }
    };
    const goback = () => {
      common_vendor.index.redirectTo({
        url: "/pages/my/productOrder/index"
      });
    };
    const refunt = async () => {
      common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:230", productDetails.value.state);
      let res;
      if (productDetails.value.state == 1) {
        res = await service_sys_product.productRefund({
          userid: userInfo.value.id,
          orderid: orderid.value,
          money: 0
        });
      } else if (productDetails.value.state == 2) {
        common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:239", "退款金额", parseFloat(productDetails.value.price2) * 100);
        res = await service_sys_product.productRefund({
          userid: userInfo.value.id,
          orderid: orderid.value,
          money: parseFloat(productDetails.value.price2) * 100
        });
      }
      if (res.data.code == "200") {
        common_vendor.index.showToast({
          title: res.data.msg,
          icon: "none"
        });
        getOwnOrder();
      }
    };
    const sureShouHuoOrzhi = async () => {
      if (productDetails.value.sendtime || productDetails.value.sendtype == 1 && productDetails.value.state == 2) {
        const res = await service_sys_product.reciveProduct({
          userid: userInfo.value.id,
          order_id: orderid.value
        });
        if (res.data.code == "200") {
          common_vendor.index.navigateTo({
            url: "/pages/my/productOrder/index"
          });
        }
      } else if (productDetails.value.state == 1) {
        const des = `用户ID${userInfo.value.id}购买了商品ID${productDetails.value.productid}的ID${productDetails.value.skuid}规格${productDetails.value.number}件`;
        const result = await service_sys_pay.wxpayproduct({
          uid: userInfo.value.id,
          order_id: productDetails.value.id,
          des,
          address: productDetails.value.sendtype == 2 ? productDetails.value.address : "",
          red_packet_id: selectedPacket.value ? selectedPacket.value.id : 0
        });
        if (result.data.code == "200") {
          const payParams = result.data.data;
          await new Promise((resolve, reject) => {
            common_vendor.wx$1.requestPayment({
              timeStamp: payParams.timeStamp,
              // 时间戳
              nonceStr: payParams.nonceStr,
              // 随机字符串
              package: payParams.package,
              // 统一下单接口返回的 prepay_id 格式如：prepay_id=***
              signType: payParams.signType,
              // 签名类型
              paySign: payParams.paySign,
              // 签名
              success(res) {
                common_vendor.wx$1.showToast({
                  title: "支付成功",
                  icon: "success"
                });
              },
              fail(err) {
                common_vendor.index.__f__("error", "at pages/my/productOrder/productorderdetail.vue:301", "支付失败", err);
                common_vendor.wx$1.showToast({
                  title: "支付失败",
                  icon: "none"
                });
              },
              complete(res) {
                common_vendor.index.__f__("log", "at pages/my/productOrder/productorderdetail.vue:308", "支付完成", res);
              }
            });
          });
        }
      }
    };
    const toreview = () => {
      common_vendor.index.navigateTo({
        url: `/pages/my/productOrder/review?oid=${orderid.value}&shopid=${shopinformation.value.id}&type=2`
      });
    };
    common_vendor.onLoad((options) => {
      orderid.value = parseInt(options.orderid);
    });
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
          common_vendor.index.__f__("warn", "at pages/my/productOrder/productorderdetail.vue:336", "用户信息未初始化，跳过后续操作");
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/my/productOrder/productorderdetail.vue:339", "初始化失败:", error);
      }
    });
    return (_ctx, _cache) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D, _E, _F, _G, _H, _I, _J, _K, _L, _M, _N, _O, _P, _Q, _R, _S, _T, _U, _V, _W, _X, _Y, _Z, __, _$, _aa, _ba, _ca, _da, _ea, _fa, _ga, _ha, _ia, _ja;
      return common_vendor.e({
        a: common_vendor.unref(whiteHeight) + "px",
        b: common_vendor.o(goback),
        c: common_vendor.p({
          size: "24",
          color: "#333",
          name: "arrow-left"
        }),
        d: common_vendor.t(((_a = productDetails.value) == null ? void 0 : _a.recetime) ? "交易成功" : ((_b = productDetails.value) == null ? void 0 : _b.state) == 2 ? "下单成功" : "待支付"),
        e: common_vendor.unref(titleHeight) + "px",
        f: ((_c = productDetails.value) == null ? void 0 : _c.sendtype) == 2
      }, ((_d = productDetails.value) == null ? void 0 : _d.sendtype) == 2 ? {
        g: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        h: common_vendor.t((_e = productDetails.value) == null ? void 0 : _e.address)
      } : {}, {
        i: ((_f = productDetails.value) == null ? void 0 : _f.sendtype) == 1
      }, ((_g = productDetails.value) == null ? void 0 : _g.sendtype) == 1 ? {} : {}, {
        j: common_vendor.t((_h = productDetails.value) == null ? void 0 : _h.shop_name),
        k: `${common_vendor.unref(config_config.baseimage)}${(_i = productDetails.value) == null ? void 0 : _i.small_img}`,
        l: common_vendor.t((_j = productDetails.value) == null ? void 0 : _j.name),
        m: common_vendor.t((_k = productDetails.value) == null ? void 0 : _k.price1),
        n: common_vendor.t((_l = productDetails.value) == null ? void 0 : _l.skuname),
        o: common_vendor.t((_m = productDetails.value) == null ? void 0 : _m.number),
        p: ((_n = productDetails.value) == null ? void 0 : _n.state) == 1
      }, ((_o = productDetails.value) == null ? void 0 : _o.state) == 1 ? {
        q: common_vendor.t(selectedPacket.value ? `已优惠￥${selectedPacket.value.amount}` : usablePackets.value.length ? `${usablePackets.value.length}个红包可用` : "暂无可用红包"),
        r: common_vendor.p({
          name: "arrow-right",
          color: "#999",
          size: "14"
        }),
        s: common_vendor.o(choosePacket)
      } : {}, {
        t: common_vendor.t(((_p = productDetails.value) == null ? void 0 : _p.state) == 2 ? `实付款￥${(_q = productDetails.value) == null ? void 0 : _q.price2}` : ((_r = productDetails.value) == null ? void 0 : _r.refundstate) == 0 ? `待支付￥${(_s = productDetails.value) == null ? void 0 : _s.price1}` : ""),
        v: common_vendor.t(((_t = productDetails.value) == null ? void 0 : _t.refundstate) == 0 && ((_u = productDetails.value) == null ? void 0 : _u.state) == 3 ? "已取消订单" : ((_v = productDetails.value) == null ? void 0 : _v.state) == 1 ? "取消订单" : ((_w = productDetails.value) == null ? void 0 : _w.refundstate) == 0 && !((_x = productDetails.value) == null ? void 0 : _x.sendtime) ? "退款" : ""),
        w: common_vendor.o(refunt),
        x: common_vendor.s(((_y = productDetails.value) == null ? void 0 : _y.state) !== 1 && ((_z = productDetails.value) == null ? void 0 : _z.refundstate) !== 0 && ((_A = productDetails.value) == null ? void 0 : _A.state) !== 3 || ((_B = productDetails.value) == null ? void 0 : _B.recetime) || ((_C = productDetails.value) == null ? void 0 : _C.sendtime) ? {
          padding: "0px"
        } : {}),
        y: [1, 2, 3].includes((_D = productDetails.value) == null ? void 0 : _D.refundstate)
      }, [1, 2, 3].includes((_E = productDetails.value) == null ? void 0 : _E.refundstate) ? {
        z: common_vendor.t(((_F = productDetails.value) == null ? void 0 : _F.refundstate) == 1 ? "已退款" : ((_G = productDetails.value) == null ? void 0 : _G.refundstate) == 2 ? "退款中" : "商家拒绝退款")
      } : {}, {
        A: ((_H = productDetails.value) == null ? void 0 : _H.refundstate) == 0
      }, ((_I = productDetails.value) == null ? void 0 : _I.refundstate) == 0 ? {
        B: common_vendor.t(((_J = productDetails.value) == null ? void 0 : _J.recetime) ? "交易成功" : ((_K = productDetails.value) == null ? void 0 : _K.state) == 1 ? "待支付" : ((_L = productDetails.value) == null ? void 0 : _L.state) == 2 && !((_M = productDetails.value) == null ? void 0 : _M.sendtime) && ((_N = productDetails.value) == null ? void 0 : _N.sendtype) == 2 ? "待发货" : ((_O = productDetails.value) == null ? void 0 : _O.sendtime) ? "确认收货" : ((_P = productDetails.value) == null ? void 0 : _P.state) == 2 && ((_Q = productDetails.value) == null ? void 0 : _Q.sendtype) == 1 && !((_R = productDetails.value) == null ? void 0 : _R.recetime) ? "去取件" : ""),
        C: common_vendor.o(sureShouHuoOrzhi),
        D: common_vendor.s(((_S = productDetails.value) == null ? void 0 : _S.state) == 3 ? {
          padding: "0px"
        } : {})
      } : {}, {
        E: (_T = productDetails.value) == null ? void 0 : _T.recetime
      }, ((_U = productDetails.value) == null ? void 0 : _U.recetime) ? {
        F: common_vendor.o(toreview)
      } : {}, {
        G: (_V = productDetails.value) == null ? void 0 : _V.paytime
      }, ((_W = productDetails.value) == null ? void 0 : _W.paytime) ? common_vendor.e({
        H: common_vendor.t((_X = productDetails.value) == null ? void 0 : _X.paytime),
        I: ((_Y = productDetails.value) == null ? void 0 : _Y.sendtime) || productDetails.value.sendtype == 1
      }, ((_Z = productDetails.value) == null ? void 0 : _Z.sendtime) || productDetails.value.sendtype == 1 ? common_vendor.e({
        J: ((__ = productDetails.value) == null ? void 0 : __.sendtime) && productDetails.value.sendtype == 2
      }, ((_$ = productDetails.value) == null ? void 0 : _$.sendtime) && productDetails.value.sendtype == 2 ? {
        K: common_vendor.t((_aa = productDetails.value) == null ? void 0 : _aa.sendtime)
      } : {}, {
        L: (_ba = productDetails.value) == null ? void 0 : _ba.recetime
      }, ((_ca = productDetails.value) == null ? void 0 : _ca.recetime) ? {
        M: common_vendor.t((_da = productDetails.value) == null ? void 0 : _da.recetime)
      } : {}, {
        N: (_ea = productDetails.value) == null ? void 0 : _ea.track_num
      }, ((_fa = productDetails.value) == null ? void 0 : _fa.track_num) ? {
        O: common_vendor.t((_ga = productDetails.value) == null ? void 0 : _ga.track_num)
      } : {}, {
        P: common_vendor.t((_ha = shopinformation.value) == null ? void 0 : _ha.contact_phone),
        Q: common_vendor.o(makePhone),
        R: (_ia = productDetails.value) == null ? void 0 : _ia.recetime
      }, ((_ja = productDetails.value) == null ? void 0 : _ja.recetime) ? {
        S: common_vendor.f(warranties.value, (item, index, i0) => {
          var _a2;
          return {
            a: common_vendor.t((_a2 = baoxiuLists.value.find((list) => list.id === item.warrantyid)) == null ? void 0 : _a2.ruler),
            b: common_vendor.t(item.warrantytime),
            c: index
          };
        })
      } : {}) : {}) : {}, {
        T: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-a81601cb"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/my/productOrder/productorderdetail.js.map
