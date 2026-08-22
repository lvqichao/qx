import req from '@/utils/request'
//商户

/** 轮播图列表 POST /banner/list */
export async function bannerList(body?: any, options?: { [key: string]: any }) {
  return req('/banner/list', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}

/** 品牌列表 GET /shop/brand */
export async function shopBrand(body?: any, options?: { [key: string]: any }) {
  return req('/shop/brand', {
    method: 'GET',
    data: (body || {}),
    ...(options || {}),
  })
}

/** 商家标签列表 GET /shop/tag */
export async function shopTag(body?: any, options?: { [key: string]: any }) {
  return req('/shop/tag', {
    method: 'GET',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 服务项目列表 GET /shop/service */
export async function shopService(body?: any, options?: { [key: string]: any }) {
  return req('/shop/service', {
    method: 'GET',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 救援故障分类列表（分类+子项聚合） GET /shop/rescueList */
export async function rescueList(body?: any, options?: { [key: string]: any }) {
  return req('/shop/rescueList', {
    method: 'GET',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 商家认证 POST /shop/auth */
export async function shopAuth(body?: any, options?: { [key: string]: any }) {
  return req('/shop/auth', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 商户详情 POST /shop/info */
export async function shopInfo(body?: any, options?: { [key: string]: any }) {
  return req('/shop/info', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 商家列表 POST /shop/list */
export async function shoplist(body?: any, options?: { [key: string]: any }) {
  return req('/shop/list', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 钱包信息 POST /shop/wallet */
export async function shopWallet(body?: any, options?: { [key: string]: any }) {
  return req('/shop/wallet', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 优惠券 POST /shop/coupon */
export async function shopCoupon(body?: any, options?: { [key: string]: any }) {
  return req('/shop/coupon', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 商家已发布红包列表 POST /shop/redpacketlist */
export async function shopRedPacketList(body?: any, options?: { [key: string]: any }) {
  return req('/shop/redpacketlist', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 敏感词 POST /shop/keyword */
export async function keyword(body?: any, options?: { [key: string]: any }) {
  return req('/shop/keyword', {
    method: 'GET',
    data: (body || {}),
    ...(options || {}),
  })
}

