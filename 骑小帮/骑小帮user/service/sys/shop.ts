import req from '@/utils/request'
//商户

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
/** banner列表 POST /banner/list */
export async function bannerList(body?: any, options?: { [key: string]: any }) {
  return req('/banner/list', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
   
/** 优惠券列表 POST /shop/couponlist */
export async function couponlist(body?: any, options?: { [key: string]: any }) {
  return req('/shop/couponlist', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}

/** 优惠券领取 POST /shop/getcoupon */
export async function getcoupon(body?: any, options?: { [key: string]: any }) {
  return req('/shop/getcoupon', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 优惠券领取 POST /shop/mycoupon */
export async function mycoupon(body?: any, options?: { [key: string]: any }) {
  return req('/shop/mycoupon', {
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