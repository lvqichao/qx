import req from '@/utils/request'
//商品

/** 新增商品 POST /product/create */
export async function productCreat(body?: any, options?: { [key: string]: any }) {
  return req('/product/create', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}

/** 商品列表 GET /product/list */
export async function productList(body?: any, options?: { [key: string]: any }) {
  return req('/product/list', {
    method: 'GET',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 商家获取自己发布的商品列表  POST /product/ownlist */
export async function productOwnlist(body?: any, options?: { [key: string]: any }) {
  return req('/product/ownlist', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 商品详情 POST /product/info */
export async function productInfo(body?: any, options?: { [key: string]: any }) {
  return req('/product/info', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 下架商品 POST /product/down */
export async function productDown(body?: any, options?: { [key: string]: any }) {
  return req('/product/down', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 编辑商品 POST /product/edit */
export async function productEdit(body?: any, options?: { [key: string]: any }) {
  return req('/product/edit', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 商品下单 POST /product/createOrder */
export async function createOrder(body?: any, options?: { [key: string]: any }) {
  return req('/product/createOrder', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 用户/商户查看自己的商品订单 POST /product/ownOrder */
export async function ownOrder(body?: any, options?: { [key: string]: any }) {
  return req('/product/ownOrder', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 确认收货 POST /product/reciveProduct */
export async function reciveProduct(body?: any, options?: { [key: string]: any }) {
  return req('/product/reciveProduct', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 商家发货 POST /product/sendProduct */
export async function sendProduct(body?: any, options?: { [key: string]: any }) {
  return req('/product/sendProduct', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 商品取消订单/申请退款 POST product/refund */
export async function productRefund(body?: any, options?: { [key: string]: any }) {
  return req('/product/refund', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 保修项目列表 POST /product/warrantyList */
export async function warrantyList(body?: any, options?: { [key: string]: any }) {
  return req('/product/warrantyList', {
    method: 'GET',
    data: (body || {}),
    ...(options || {}),
  })
}
