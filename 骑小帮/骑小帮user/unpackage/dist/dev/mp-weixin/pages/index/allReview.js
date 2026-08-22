"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_review = require("../../service/sys/review.js");
const service_sys_user = require("../../service/sys/user.js");
const _sfc_main = {
  __name: "allReview",
  setup(__props) {
    const reviewLists = common_vendor.ref([]);
    const shopid = common_vendor.ref();
    const productid = common_vendor.ref();
    const type = common_vendor.ref();
    common_vendor.onMounted(() => {
    });
    common_vendor.onLoad((options) => {
      common_vendor.index.__f__("log", "at pages/index/allReview.vue:54", options);
      const who = options.who;
      if (who == "shop") {
        shopid.value = options.masterid;
        type.value = 1;
      } else if (who == "pro") {
        productid.value = options.masterid;
        type.value = 2;
      }
      getreviews();
    });
    const getreviews = async () => {
      const res = await service_sys_review.reviewIndex({
        type: type.value,
        masterid: shopid.value || productid.value
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/index/allReview.vue:72", "评论列表", res.data.data);
        reviewLists.value = res.data.data;
      }
    };
    const getuser = async (uid) => {
      const res = await service_sys_user.getuserInfo({
        uid
      });
      if (res.data.code == 200) {
        reviewuser.value = res.data.data;
        common_vendor.index.__f__("log", "at pages/index/allReview.vue:83", "reviewuser", reviewuser.value);
      }
    };
    const getStarDescription = (xing) => {
      switch (xing) {
        case 1:
          return "一星";
        case 2:
          return "二星";
        case 3:
          return "三星";
        case 4:
          return "四星";
        case 5:
          return "五星";
        default:
          return "";
      }
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(reviewLists.value, (item, index, i0) => {
          var _a, _b, _c;
          return {
            a: common_vendor.t(item == null ? void 0 : item.updatetime.split(" ")[0]),
            b: item.is_anonymous || !((_a = getuser(item.userid)) == null ? void 0 : _a.head_img) ? "../../static/ni.png" : `${_ctx.baseimage}${(_b = getuser(item.userid)) == null ? void 0 : _b.head_img}`,
            c: common_vendor.t(item.is_anonymous ? "匿名用户" : (_c = getuser(item.userid)) == null ? void 0 : _c.nickname),
            d: common_vendor.f(item.rate, (star, k1, i1) => {
              return {
                a: star
              };
            }),
            e: common_vendor.t(getStarDescription(item.rate)),
            f: common_vendor.t(item.content),
            g: index
          };
        }),
        b: `${common_vendor.unref(config_config.baseimg)}/xing.png`,
        c: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-05085d82"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/allReview.js.map
