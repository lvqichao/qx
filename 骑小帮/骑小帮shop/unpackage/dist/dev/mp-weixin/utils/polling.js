"use strict";
function pollRequest(apiRequest, interval, successCallback, errorCallback) {
  let timer = null;
  let isRequesting = false;
  const execute = async () => {
    if (isRequesting)
      return;
    isRequesting = true;
    try {
      const response = await apiRequest();
      if (response && response.code == "200") {
        successCallback(response);
      }
    } catch (error) {
      if (errorCallback) {
        errorCallback(error);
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
      clearInterval(timer);
      timer = null;
    }
  };
  startPolling();
  return stopPolling;
}
exports.pollRequest = pollRequest;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/polling.js.map
