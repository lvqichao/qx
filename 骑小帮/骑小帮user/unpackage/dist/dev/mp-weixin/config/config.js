"use strict";
const base = {
  // 请求地址
  req: {
    baseUrl: "/api/",
    mapUrl: "https://www.xymybb.cn/api/"
  }
};
const baseimg = "https://www.xymybb.cn/baseimages";
const baseimage = "https://img.xymybb.cn/";
const encodeImageUrl = (url) => {
  try {
    return encodeURI(url).replace(/#/g, "%23");
  } catch (error) {
    return url;
  }
};
const normalizeImageUrl = (url) => {
  const value = String(url || "").trim();
  if (!value)
    return "";
  let normalizedUrl = "";
  if (value.startsWith("https://")) {
    normalizedUrl = value;
  } else if (value.startsWith("http://")) {
    normalizedUrl = value.replace(/^http:\/\//, "https://");
  } else if (value.startsWith("//")) {
    normalizedUrl = `https:${value}`;
  } else {
    normalizedUrl = `${baseimage}${value.replace(/^\/+/, "")}`;
  }
  return encodeImageUrl(normalizedUrl);
};
const normalizeImageList = (value) => {
  const list = Array.isArray(value) ? value : typeof value === "string" ? (() => {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : value.split(",");
    } catch (error) {
      return value.split(",");
    }
  })() : [];
  return list.map(normalizeImageUrl).filter(Boolean);
};
const apiKey = "c25c3a2aba342bc3289194efdc37a8f7";
exports.apiKey = apiKey;
exports.base = base;
exports.baseimage = baseimage;
exports.baseimg = baseimg;
exports.normalizeImageList = normalizeImageList;
exports.normalizeImageUrl = normalizeImageUrl;
//# sourceMappingURL=../../.sourcemap/mp-weixin/config/config.js.map
