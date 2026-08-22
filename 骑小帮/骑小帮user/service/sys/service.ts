import req from '@/utils/request'

//服务
 
 
 /** 发布服务订单 POST /service/publish */
 export async function servicePublish(body?: any, options?: { [key: string]: any }) {
   return req('/service/publish', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 商家接单 POST /service/accept */
 export async function serviceAccept(body?: any, options?: { [key: string]: any }) {
   return req('/service/accept', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 维修人员上传位置信息 POST /service/uploadLocation */
 export async function uploadLocation(body?: any, options?: { [key: string]: any }) {
   return req('/service/uploadLocation', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 用户获取位置信息 POST /service/getLocation*/
 export async function userGetLocation(body?: any, options?: { [key: string]: any }) {
   return req('/service/getLocation', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 维修人员主动点击到达 POST /service/arrive */
 export async function weixiuArrive(body?: any, options?: { [key: string]: any }) {
   return req('/service/arrive', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 维修完成 POST /service/finish */
 export async function serviceFinish(body?: any, options?: { [key: string]: any }) {
   return req('/service/finish', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 商户调整价格 POST /service/changePrice */
 export async function changePrice(body?: any, options?: { [key: string]: any }) {
   return req('/service/changePrice', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 抢单大厅列表 POST /service/listOne */
 export async function listOne(body?: any, options?: { [key: string]: any }) {
   return req('/service/listOne', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 接单大厅列表 POST /service/listTwo */
 export async function listTwo(body?: any, options?: { [key: string]: any }) {
   return req('/service/listTwo', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 服务订单详情 POST /service/info */
 export async function serviceInfo(body?: any, options?: { [key: string]: any }) {
   return req('/service/info', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 用户取消订单 POST /service/userCancel */
 export async function userCancel(body?: any, options?: { [key: string]: any }) {
   return req('/service/userCancel', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 
 /** 商家取消订单 POST /service/shopCancel */
 export async function shopCancel(body?: any, options?: { [key: string]: any }) {
   return req('/service/shopCancel', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 
 /** 查看自己发布过/维修过的服务订单 POST /service/ownOrder */
 export async function ownOrder(body?: any, options?: { [key: string]: any }) {
   return req('/service/ownOrder', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 用户主动加价 POST /service/priceup */
 export async function priceup(body?: any, options?: { [key: string]: any }) {
   return req('/service/priceup', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 用户确认维修已完成 POST /service/userConfirm */
 export async function userConfirm(body?: any, options?: { [key: string]: any }) {
   return req('/service/userConfirm', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 发布预约上门服务订单 POST /service/publishTwo */
 export async function publishTwo(body?: any, options?: { [key: string]: any }) {
   return req('/service/publishTwo', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 预约上门订单列表 POST /service/listThree */
 export async function listThree(body?: any, options?: { [key: string]: any }) {
   return req('/service/listThree', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 // /** 检查是否有新订单 POST /service/hasNew */
 // export async function checkhasNew(body?: any, options?: { [key: string]: any }) {
 //   return req('/service/hasNew', {
 //     method: 'POST',
 //     data: (body || {}),
 //     ...(options || {}),
 //   })
 // }
 
 






