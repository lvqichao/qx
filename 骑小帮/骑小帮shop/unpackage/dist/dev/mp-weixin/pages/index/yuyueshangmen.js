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
          common_vendor.index.__f__("log", "at pages/index/yuyueshangmen.vue:69", res);
          latitude.value = res.latitude;
          longitude.value = res.longitude;
          common_vendor.index.__f__("log", "at pages/index/yuyueshangmen.vue:72", "当前位置的经度：", res.longitude);
          common_vendor.index.__f__("log", "at pages/index/yuyueshangmen.vue:73", "当前位置的纬度：", res.latitude);
          getshoplist();
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/index/yuyueshangmen.vue:77", "获取位置失败：", err);
        }
      });
    };
    const getshoplist = async () => {
      const res = await service_sys_shop.shoplist({
        longitude: longitude.value,
        latitude: latitude.value
      });
      if (res.data.code == "200") {
        common_vendor.index.__f__("log", "at pages/index/yuyueshangmen.vue:88", "商户列表", res);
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
          return {
            a: item.logo_img,
            b: common_vendor.t(item.shop_name),
            c: common_vendor.f(item.tag.slice(0, 5), (serviceItem, sIndex, i1) => {
              return {
                a: common_vendor.t(serviceItem),
                b: sIndex
              };
            }),
            d: common_vendor.t(item.distance < 1 ? (item.distance * 1e3).toFixed(0) + "m" : item.distance.toFixed(1) + "km"),
            e: common_vendor.t(item.city),
            f: common_vendor.t(item.place),
            g: index,
            h: common_vendor.o(($event) => toDetail(item.id), index)
          };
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
