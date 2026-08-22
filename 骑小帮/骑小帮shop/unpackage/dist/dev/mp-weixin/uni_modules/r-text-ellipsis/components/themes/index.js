"use strict";
const uni_modules_rTextEllipsis_components_themes_theme_dark_index = require("./theme/dark/index.js");
const uni_modules_rTextEllipsis_components_themes_theme_default_index = require("./theme/default/index.js");
const common_vendor = require("../../../../common/vendor.js");
const uni_modules_rTextEllipsis_components_themes_theme_default_modules_base = require("./theme/default/modules/base.js");
const files = /* @__PURE__ */ Object.assign({ "./theme/dark/index.js": uni_modules_rTextEllipsis_components_themes_theme_dark_index.__vite_glob_0_0, "./theme/default/index.js": uni_modules_rTextEllipsis_components_themes_theme_default_index.__vite_glob_0_1 });
const datas = common_vendor.ref(
  (() => Object.keys(files).reduce(
    (pre, key) => {
      var _a;
      return { ...pre, [key]: (_a = files[key].default) == null ? void 0 : _a.value };
    },
    []
  ))()
);
const getComponentThemeCssVar = (themeName = "default", componentName) => {
  const useTheme = datas.value[Object.keys(datas.value).find((m) => m.indexOf(themeName) >= 0)];
  let cssVar = {};
  if (componentName != "r-base") {
    let keys = Object.keys(useTheme).filter(
      (m) => m.indexOf(componentName) >= 0
    );
    keys.forEach((t) => {
      cssVar[`--${t}`] = useTheme[t];
    });
  } else {
    let keys = Object.keys(useTheme).filter(
      (m) => Object.keys(uni_modules_rTextEllipsis_components_themes_theme_default_modules_base.baseData.value).some((t) => t == m)
    );
    keys.forEach((t) => {
      cssVar[`--${t}`] = useTheme[t];
    });
  }
  return cssVar;
};
exports.getComponentThemeCssVar = getComponentThemeCssVar;
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/uni_modules/r-text-ellipsis/components/themes/index.js.map
