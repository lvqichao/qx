/**
 * 计算两个经纬度之间的距离（单位：米）
 * @param lat1 - 起点纬度
 * @param lng1 - 起点经度
 * @param lat2 - 终点纬度
 * @param lng2 - 终点经度
 * @returns 距离（米，四舍五入到整数）
 */
export function getDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6_371_000; // 地球半径（米）
  const φ1 = (lat1 * Math.PI) / 180; // 转为弧度
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lng2 - lng1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

/**
 * 格式化距离（自动转换为米或千米）
 * @param distance - 距离（米）
 * @returns 格式化后的字符串（如 "500m" 或 "1.2km"）
 */
export function formatDistance(distance: number): string {
  return distance < 1_000 
    ? `${distance}m` 
    : `${(distance / 1_000).toFixed(1)}km`;
}

// ==================== 进阶用法 ====================

/**
 * 坐标点类型
 */
interface Coordinate {
  lat: number;
  lng: number;
}

/**
 * 计算两个坐标点之间的距离（带类型校验）
 * @param point1 - 起点坐标
 * @param point2 - 终点坐标
 * @returns 距离（米）
 */
export function getDistanceBetweenPoints(
  point1: Coordinate,
  point2: Coordinate
): number {
  return getDistance(point1.lat, point1.lng, point2.lat, point2.lng);
}

/**
 * 距离单位
 */
type DistanceUnit = 'm' | 'km' | 'auto';

/**
 * 高级格式化选项
 */
interface FormatOptions {
  unit?: DistanceUnit;    // 强制单位
  precision?: number;     // 小数位数（仅km生效）
}

/**
 * 高级距离格式化
 * @param distance - 距离（米）
 * @param options - 格式化选项
 * @returns 格式化后的字符串
 */
export function formatDistanceAdvanced(
  distance: number,
  options: FormatOptions = {}
): string {
  const { unit = 'auto', precision = 1 } = options;

  switch (unit) {
    case 'm':
      return `${Math.round(distance)}m`;
    case 'km':
      return `${(distance / 1000).toFixed(precision)}km`;
    default: // 'auto'
      return distance < 1000
        ? `${Math.round(distance)}m`
        : `${(distance / 1000).toFixed(precision)}km`;
  }
}