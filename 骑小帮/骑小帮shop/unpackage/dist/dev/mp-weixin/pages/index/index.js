"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const config_config = require("../../config/config.js");
const navbar_customNavBar = require("../../navbar/customNavBar.js");
const service_sys_shop = require("../../service/sys/shop.js");
const utils_auth = require("../../utils/auth.js");
const static_libs_amapWx_130 = require("../../static/libs/amap-wx.130.js");
if (!Array) {
  const _easycom_cc_myTabbar2 = common_vendor.resolveComponent("cc-myTabbar");
  _easycom_cc_myTabbar2();
}
const _easycom_cc_myTabbar = () => "../../uni_modules/cc-myTabbar/components/cc-myTabbar/cc-myTabbar.js";
if (!Math) {
  _easycom_cc_myTabbar();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const userInfo = common_vendor.ref();
    const longitude = common_vendor.ref();
    const latitude = common_vendor.ref();
    const shangjialists = common_vendor.ref([]);
    const currentCity = common_vendor.ref();
    const homeBanners = common_vendor.ref([{ banner_img: `${config_config.baseimg}/wash.png` }]);
    const positionX = common_vendor.ref(common_vendor.index.getSystemInfoSync().windowWidth - 60);
    const positionY = common_vendor.ref(300);
    const startX = common_vendor.ref(0);
    const startY = common_vendor.ref(0);
    const isMoving = common_vendor.ref(false);
    const ordercount = common_vendor.ref(0);
    common_vendor.onShareAppMessage(() => {
      return {
        title: "骑小帮商家端",
        path: "/pages/index/index"
      };
    });
    common_vendor.onShareTimeline(() => {
      return {
        title: "骑小帮商家端"
      };
    });
    common_vendor.onShow(() => {
      ordercount.value = parseInt(common_vendor.index.getStorageSync("ordercount"));
      common_vendor.index.__f__("log", "at pages/index/index.vue:172", common_vendor.index.getStorageSync("ordercount"), ordercount.value);
    });
    common_vendor.onMounted(() => {
      try {
        const userInfoStr = common_vendor.index.getStorageSync("userInfo");
        if (userInfoStr) {
          userInfo.value = JSON.parse(userInfoStr);
        } else {
          userInfo.value = null;
        }
        getCurrentLocation();
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:187", "初始化失败:", error);
      }
    });
    const { titleHeight, whiteHeight } = navbar_customNavBar.customNavBar();
    let tools = common_vendor.ref([
      {
        icon: `${config_config.baseimg}/jingxuan.png`,
        text: "精选商城",
        url: "/pages/index/jingshop"
      },
      {
        icon: `${config_config.baseimg}/zuche.png`,
        text: "租车服务",
        url: "/pages/index/zucheservice"
      },
      {
        icon: `${config_config.baseimg}/linggong.png`,
        text: "零工之家",
        url: "/pages/index/linggonghome"
      }
    ]);
    let manners = common_vendor.ref([
      {
        text: "充电",
        img: `${config_config.baseimg}/chongdian.png`,
        url: ""
      },
      {
        text: "换电",
        img: `${config_config.baseimg}/huandian.png`,
        url: ""
      },
      {
        text: "商家入驻",
        img: `${config_config.baseimg}/shangru.png`,
        url: "/pages/my/shangjiaruzhu"
      }
    ]);
    const getCurrentLocation = () => {
      common_vendor.index.getLocation({
        type: "gcj02",
        // 坐标系类型，默认为 wgs84（GPS 坐标），可选'gcj02'（火星坐标系）
        success: (res) => {
          latitude.value = res.latitude;
          longitude.value = res.longitude;
          getshoplist();
          const amap = new static_libs_amapWx_130.AMapWX({
            key: config_config.apiKey
            // 👈 这里填高德小程序Key
          });
          common_vendor.index.__f__("log", "at pages/index/index.vue:240", "amap", amap);
          amap.getRegeo({
            location: `${longitude.value},${latitude.value}`,
            success: (res2) => {
              if (res2[0] && res2[0].regeocodeData) {
                common_vendor.index.__f__("log", "at pages/index/index.vue:245", "ress", res2);
                const addressComponent = res2[0].regeocodeData.addressComponent;
                const availableCity = typeof addressComponent.city === "string" && addressComponent.city || addressComponent.province || addressComponent.district || "";
                currentCity.value = availableCity.replace(/市$/, "");
                getBannerList();
              } else {
                common_vendor.index.showToast({
                  title: "获取地址失败",
                  icon: "none"
                });
              }
            },
            fail: (err) => {
              common_vendor.index.__f__("error", "at pages/index/index.vue:262", "逆地理编码失败：", err);
              common_vendor.index.showToast({
                title: "获取地址失败，请稍后重试",
                icon: "none"
              });
            }
          });
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/index/index.vue:271", "获取位置失败：", err);
        }
        // 使用高德地图小程序SDK进行逆地理编码
      });
    };
    const getBannerList = async () => {
      if (!currentCity.value)
        return;
      const res = await service_sys_shop.bannerList({
        city: currentCity.value
      });
      if (res.data.code == "200") {
        const banners = Array.isArray(res.data.data) ? res.data.data : [];
        const validBanners = banners.filter((item) => getBannerImage(item));
        if (validBanners.length) {
          homeBanners.value = validBanners;
        }
      }
    };
    const getshoplist = async () => {
      const res = await service_sys_shop.shoplist({
        longitude: longitude.value,
        latitude: latitude.value
      });
      if (res.data.code == "200") {
        shangjialists.value = res.data.data.sort((a, b) => {
          return a.distance - b.distance;
        });
      }
    };
    common_vendor.onReady(() => {
      common_vendor.index.hideTabBar();
    });
    const toNewPage = (url) => {
      common_vendor.index.navigateTo({
        url
      });
    };
    const getBannerImage = (item) => {
      return (item == null ? void 0 : item.banner_img) || (item == null ? void 0 : item.img) || (item == null ? void 0 : item.image) || (item == null ? void 0 : item.url) || (item == null ? void 0 : item.pic) || (item == null ? void 0 : item.picture) || "";
    };
    const toBannerProduct = (item) => {
      const productid = (item == null ? void 0 : item.product_id) || (item == null ? void 0 : item.productid) || (item == null ? void 0 : item.productId);
      if (!productid)
        return;
      common_vendor.index.navigateTo({
        url: `/pages/index/productdetails?productid=${productid}`
      });
    };
    const toUrl = async (item) => {
      if (!item.url)
        return;
      if (item.text === "商家入驻") {
        const isLogin = await utils_auth.requireLogin();
        if (!isLogin)
          return;
      }
      common_vendor.index.navigateTo({ url: item.url });
    };
    common_vendor.onPullDownRefresh(async () => {
      common_vendor.index.__f__("log", "at pages/index/index.vue:341", "下拉刷新触发");
      try {
        await getCurrentLocation();
        common_vendor.index.showToast({ title: "刷新成功", icon: "none" });
      } catch (err) {
        common_vendor.index.showToast({ title: "刷新失败: " + err.message, icon: "none" });
      } finally {
        common_vendor.index.stopPullDownRefresh();
      }
    });
    const toDetail = (id) => {
      common_vendor.index.navigateTo({
        url: `/pages/index/shangjiaDetail?shopid=${id}`
      });
    };
    const onTouchStart = (e) => {
      e.preventDefault();
      e.stopPropagation();
      startX.value = e.touches[0].clientX;
      startY.value = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      isMoving.value = true;
      const moveX = e.touches[0].clientX - startX.value;
      const moveY = e.touches[0].clientY - startY.value;
      positionX.value += moveX;
      positionY.value += moveY;
      const windowWidth = common_vendor.index.getSystemInfoSync().windowWidth;
      const windowHeight = common_vendor.index.getSystemInfoSync().windowHeight;
      positionX.value = Math.max(0, Math.min(positionX.value, windowWidth - 60));
      positionY.value = Math.max(0, Math.min(positionY.value, windowHeight - 60));
      startX.value = e.touches[0].clientX;
      startY.value = e.touches[0].clientY;
    };
    const onTouchEnd = () => {
      setTimeout(() => {
        isMoving.value = false;
      }, 200);
    };
    const handleClick = async () => {
      if (!isMoving.value) {
        const isLogin = await utils_auth.requireLogin();
        if (!isLogin)
          return;
        common_vendor.index.navigateTo({
          url: "/pages/my/order/order?entry=home"
        });
      }
    };
    const lookall = () => {
      common_vendor.index.navigateTo({
        url: "/pages/index/yuyueshangmen"
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.p({
          tabBarShow: 0
        }),
        b: `${common_vendor.unref(config_config.baseimg)}/bg-1.png`,
        c: `${common_vendor.unref(config_config.baseimg)}/map.png`,
        d: common_vendor.t(currentCity.value),
        e: `${common_vendor.unref(config_config.baseimg)}/shen.png`,
        f: `${common_vendor.unref(config_config.baseimg)}/search.png`,
        g: common_vendor.f(homeBanners.value, (item, index, i0) => {
          return {
            a: getBannerImage(item),
            b: common_vendor.o(($event) => toBannerProduct(item), item.id || index),
            c: item.id || index
          };
        }),
        h: common_vendor.unref(whiteHeight) + common_vendor.unref(titleHeight) + "px",
        i: common_vendor.f(common_vendor.unref(tools), (item, index, i0) => {
          return {
            a: item.icon,
            b: common_vendor.t(item.text),
            c: index,
            d: common_vendor.o(($event) => toNewPage(item.url), index)
          };
        }),
        j: common_vendor.f(common_vendor.unref(manners), (item, index, i0) => {
          return {
            a: index,
            b: item.img,
            c: common_vendor.o(($event) => toUrl(item), index)
          };
        }),
        k: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        l: common_vendor.o(lookall),
        m: common_vendor.f(shangjialists.value.slice(0, 15), (item, index, i0) => {
          return {
            a: item.logo_img,
            b: common_vendor.t(item.shop_name),
            c: common_vendor.f(item.tag, (serviceItem, sIndex, i1) => {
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
        n: `${common_vendor.unref(config_config.baseimg)}/xing.png`,
        o: `${common_vendor.unref(config_config.baseimg)}/local.png`,
        p: shangjialists.value.length <= 15
      }, shangjialists.value.length <= 15 ? {} : {
        q: `${common_vendor.unref(config_config.baseimg)}/more.png`,
        r: common_vendor.o(lookall)
      }, {
        s: common_assets._imports_0,
        t: ordercount.value > 0
      }, ordercount.value > 0 ? {
        v: common_vendor.t(ordercount.value)
      } : {}, {
        w: positionY.value + "px",
        x: common_vendor.o(onTouchStart),
        y: common_vendor.o(onTouchMove),
        z: common_vendor.o(onTouchEnd),
        A: common_vendor.o(handleClick),
        B: common_vendor.gei(_ctx, "")
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-1cf27b2a"]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
