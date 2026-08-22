"use strict";
const common_vendor = require("../../common/vendor.js");
const config_config = require("../../config/config.js");
const service_sys_shop = require("../../service/sys/shop.js");
const _sfc_main = {
  __name: "yuyueshangmen",
  setup(__props) {
    const longitude = common_vendor.ref();
    const latitude = common_vendor.ref();
    const shangjialists = common_vendor.ref([]);
    const firstValue = (...values) => values.find((value) => value !== void 0 && value !== null && String(value).trim() !== "");
    const formatReviewText = (item = {}) => {
      const count = firstValue(
        item.review_count,
        item.reviewCount,
        item.comment_count,
        item.commentCount,
        item.evaluate_count,
        item.evaluateCount,
        item.rate_count,
        item.rateCount,
        item.pingjia,
        item.review_num,
        item.reviewNum
      );
      const reviewCount = Number(count);
      return Number.isFinite(reviewCount) && reviewCount > 0 ? `${reviewCount}条评价` : "暂无评价";
    };
    const toDetail = (id) => {
      common_vendor.index.navigateTo({
        url: `/pages/index/shangjiaDetail?shopid=${id}`
      });
    };
    const getCurrentLocation = () => {
      common_vendor.index.getLocation({
        type: "gcj02",
        // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/index/yuyueshangmen.vue:91", res);
          latitude.value = res.latitude;
          longitude.value = res.longitude;
          common_vendor.index.__f__("log", "at pages/index/yuyueshangmen.vue:94", "当前位置的经度：", res.longitude);
          common_vendor.index.__f__("log", "at pages/index/yuyueshangmen.vue:95", "当前位置的纬度：", res.latitude);
          getshoplist();
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/index/yuyueshangmen.vue:99", "获取位置失败：", err);
        }
      });
    };
    const getshoplist = async () => {
      const res = await service_sys_shop.shoplist({
        longitude: longitude.value,
        latitude: latitude.value
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/index/yuyueshangmen.vue:110", "商户列表", res);
        shangjialists.value = res.data.data.sort((a, b) => {
          return a.distance - b.distance;
        });
      }
    };
    common_vendor.onMounted(() => {
      getCurrentLocation();
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(shangjialists.value, (item, index, i0) => {
          return common_vendor.e({
            a: item.logo_img,
            b: common_vendor.t(item.shop_name),
            c: common_vendor.t(formatReviewText(item)),
            d: common_vendor.f(item.tag.slice(0, 5), (serviceItem, sIndex, i1) => {
              return {
                a: common_vendor.t(serviceItem),
                b: sIndex
              };
            }),
            e: item.tag && item.tag.length > 5
          }, item.tag && item.tag.length > 5 ? {} : {}, {
            f: common_vendor.t(item.distance < 1 ? (item.distance * 1e3).toFixed(0) + "m" : item.distance.toFixed(1) + "km"),
            g: common_vendor.t(item.city),
            h: common_vendor.t(item.place),
            i: index,
            j: common_vendor.o(($event) => toDetail(item.id), index)
          });
        }),
        b: `${common_vendor.unref(config_config.baseimg)}/xing.png`,
        c: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        d: common_vendor.gei(_ctx, "")
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-2d2e70e7"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/yuyueshangmen.js.map
