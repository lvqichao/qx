/**
 * 增强版请求工具（返回完整响应对象）
 */
import { base } from '../config/config';
import { clearLoginData } from './auth';

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  data?: any;
  header?: Record<string, string>;
  timeout?: number;
  dataType?: string;
  responseType?: string;
  hideLoad?: boolean;
  hideErrorToast?: boolean;
  hideAutoRedirect?: boolean;
  custom?: boolean;
}

let loadingCount = 0;
let safetyTimer: ReturnType<typeof setTimeout> | null = null;

const showLoading = () => {
  if (++loadingCount === 1) {
    uni.showLoading({ title: '加载中...' });
    // 安全兜底：8秒后强制关闭，防止遮罩永久残留
    if (safetyTimer) clearTimeout(safetyTimer);
    safetyTimer = setTimeout(() => {
      uni.hideLoading();
      loadingCount = 0;
      safetyTimer = null;
    }, 8000);
  }
};

const hideLoading = () => {
  if (--loadingCount <= 0) {
    uni.hideLoading();
    loadingCount = 0;
    if (safetyTimer) {
      clearTimeout(safetyTimer);
      safetyTimer = null;
    }
  }
};

const req = async (
  url: string,
  options: RequestOptions = {}
): Promise<UniApp.RequestSuccessCallbackResult> => {
  const fullUrl = options.custom ? url : `/api${url}`.replace(base.req.baseUrl, base.req.mapUrl);
  const token = uni.getStorageSync('token');

  if (!options.hideLoad) showLoading();

  try {
    const [error, res] = await new Promise<[any, UniApp.RequestSuccessCallbackResult]>((resolve) => {
      uni.request({
        url: fullUrl,
        method: options.method || 'GET',
        data: options.data,
        header: { 'ohd': token, ...options.header },
        timeout: options.timeout ?? 60000,
        dataType: options.dataType ?? 'json',
        responseType: options.responseType ?? 'text',
        success: (res) => resolve([null, res]),
        fail: (err) => resolve([err, null])
      });
    });

    if (error) throw error;
    if (res.statusCode !== 200) {
      throw {
        code: res.statusCode,
        message: `HTTP Error [${res.statusCode}]`,
        response: res
      };
    }

    // 业务状态码检查（可选）
    if (res.data?.code !== undefined && String(res.data.code) !== "200") {
      if (!options.hideAutoRedirect && res.data.code) {
        handleBusinessCodeRedirect(Number(res.data.code));
      }
      throw res.data; // 抛出业务错误数据
    }

    return res; // 返回完整响应对象

  } catch (error) {
    if (!options.hideErrorToast) {
      const message = error.message || error.msg || '请求失败';
      uni.showToast({ title: String(message), icon: 'none' });
    }
    throw error;
  } finally {
    if (!options.hideLoad) setTimeout(hideLoading, 300);
  }
};

const handleBusinessCodeRedirect = (code: number) => {
  // 401/107: token 过期或无效 → 静默清除登录数据，不弹窗
  // 登录弹窗只在用户主动操作时通过 requireLogin() 触发
  if (code === 107 || code === 401) {
    clearLoginData()
    return
  }

  const redirectMap: Record<number, string> = {
    403: '/pages/error/403',
    404: '/pages/error/404',
    500: '/pages/error/500',
  }
  if (redirectMap[code]) {
    uni.redirectTo({ url: redirectMap[code] })
  }
};

export default req;