"use strict";
const uni_modules_rTextEllipsis_components_themes_theme_dark_modules_base = require("./modules/base.js");
const uni_modules_rTextEllipsis_components_themes_theme_default_index = require("../default/index.js");
const common_vendor = require("../../../../../../common/vendor.js");
const files = /* @__PURE__ */ Object.assign({ "./modules/base.js": uni_modules_rTextEllipsis_components_themes_theme_dark_modules_base.__vite_glob_0_0 });
const datas = common_vendor.ref(
  (() => ({
    ...uni_modules_rTextEllipsis_components_themes_theme_default_index.datas.value,
    ...Object.keys(files).reduce(
      (pre, key) => {
        var _a;
        return { ...pre, ...(_a = files[key].default) == null ? void 0 : _a.value };
      },
      []
    )
  }))()
);
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: datas
}, Symbol.toStringTag, { value: "Module" }));
exports.__vite_glob_0_0 = __vite_glob_0_0;
//# sourceMappingURL=../../../../../../../.sourcemap/mp-weixin/uni_modules/r-text-ellipsis/components/themes/theme/dark/index.js.map
