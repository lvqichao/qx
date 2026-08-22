// utils/request.js

/**
 * 全局轮询请求方法
 * @param {Function} apiRequest - 请求接口的方法（返回 Promise）
 * @param {number} interval - 轮询间隔时间（毫秒）
 * @param {Function} successCallback - 请求成功后的回调
 * @param {Function} errorCallback - 请求失败后的回调
 * @returns {Function} - 停止轮询的方法
 */
export function pollRequest(apiRequest, interval, successCallback, errorCallback) {
  let timer = null;
  let isRequesting = false;

  const execute = async () => {
    if (isRequesting) return;

    isRequesting = true;
    try {
      const response = await apiRequest(); // 发起请求
      if (response && response.code=="200") {
        successCallback(response); // 成功回调
      }
    } catch (error) {
      if (errorCallback) {
        errorCallback(error); // 错误回调
      }
    } finally {
      isRequesting = false;
    }
  };

  const startPolling = () => {
    execute();
    timer = setInterval(execute, interval);
  };

  const stopPolling = () => {
    if (timer) {
      clearInterval(timer); // 清除定时器
      timer = null;
    }
  };

  startPolling(); // 开始轮询

  return stopPolling; // 返回停止轮询的方法
}