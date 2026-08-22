"use strict";
const uni_modules_cCity_components_cCity_area = require("./area.js");
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      provinces: [],
      cities: [],
      areas: [],
      pickerValue: [0, 0, 0],
      isVisible: false
    };
  },
  props: {
    province: { type: String, default: "" },
    city: { type: String, default: "" },
    area: { type: String, default: "" },
    show: { type: Boolean, default: false }
  },
  watch: {
    province: "initializePicker",
    city: "initializePicker",
    area: "initializePicker",
    show(newVal) {
      this.isVisible = newVal;
    }
  },
  mounted() {
    this.loadProvinces();
    this.initializePicker();
  },
  methods: {
    loadProvinces() {
      this.provinces = uni_modules_cCity_components_cCity_area.dataJson.map((province) => province.name);
    },
    loadCities(provinceIndex) {
      var _a;
      this.cities = ((_a = uni_modules_cCity_components_cCity_area.dataJson[provinceIndex]) == null ? void 0 : _a.city.map((city) => city.name)) || [];
    },
    loadAreas(provinceIndex, cityIndex) {
      var _a, _b;
      this.areas = ((_b = (_a = uni_modules_cCity_components_cCity_area.dataJson[provinceIndex]) == null ? void 0 : _a.city[cityIndex]) == null ? void 0 : _b.area.map((area) => area.name)) || [];
    },
    initializePicker() {
      const provinceIndex = this.provinces.indexOf(this.province) == -1 ? 0 : this.provinces.indexOf(this.province);
      this.loadCities(provinceIndex);
      const cityIndex = this.cities.indexOf(this.city) == -1 ? 0 : this.cities.indexOf(this.city);
      this.loadAreas(provinceIndex, cityIndex);
      const areaIndex = this.areas.indexOf(this.area) == -1 ? 0 : this.areas.indexOf(this.area);
      this.pickerValue = [provinceIndex, cityIndex, areaIndex];
    },
    handlePickerChange(e) {
      var _a, _b, _c;
      const [provinceIndex, cityIndex, areaIndex] = e.detail.value;
      this.loadCities(provinceIndex);
      this.loadAreas(provinceIndex, cityIndex);
      this.pickerValue = [provinceIndex, cityIndex, areaIndex];
      const selectedProvince = this.provinces[provinceIndex];
      const selectedCity = this.cities[cityIndex];
      const selectedArea = this.areas[areaIndex];
      const areaCode = ((_c = (_b = (_a = uni_modules_cCity_components_cCity_area.dataJson[provinceIndex]) == null ? void 0 : _a.city[cityIndex]) == null ? void 0 : _b.area[areaIndex]) == null ? void 0 : _c.id) || "";
      this.$emit("updateSelection", { province: selectedProvince, city: selectedCity, area: selectedArea, areaCode });
    },
    confirmSelection() {
      this.$emit("confirm", {
        province: this.provinces[this.pickerValue[0]],
        city: this.cities[this.pickerValue[1]],
        area: this.areas[this.pickerValue[2]]
      });
      this.isVisible = false;
    },
    cancelSelection() {
      this.$emit("cancel");
      this.isVisible = false;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.isVisible
  }, $data.isVisible ? {} : {}, {
    b: common_vendor.o((...args) => $options.cancelSelection && $options.cancelSelection(...args)),
    c: common_vendor.o((...args) => $options.confirmSelection && $options.confirmSelection(...args)),
    d: common_vendor.f($data.provinces, (province, index, i0) => {
      return {
        a: common_vendor.t(province),
        b: index
      };
    }),
    e: common_vendor.f($data.cities, (city, index, i0) => {
      return {
        a: common_vendor.t(city),
        b: index
      };
    }),
    f: common_vendor.f($data.areas, (area, index, i0) => {
      return {
        a: common_vendor.t(area),
        b: index
      };
    }),
    g: $data.pickerValue,
    h: common_vendor.o((...args) => $options.handlePickerChange && $options.handlePickerChange(...args)),
    i: common_vendor.n($data.isVisible ? "slide-up" : "slide-down"),
    j: common_vendor.gei(_ctx, "")
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-b7a2b90a"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/c-city/components/c-city/c-city.js.map
