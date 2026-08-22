// 引入uni-map-common公共模块
const UniMap = require('uni-map-common');
// 初始化实例
// qqmap 腾讯地图
// amap 高德地图
let uniMap = new UniMap({
	provider: "amap", // 指定使用哪家地图供应商
	key: "	62041a4f3f78126d56268dbd133b3c28",
	needOriginalResult: false, // 是否需要返回原始信息
});