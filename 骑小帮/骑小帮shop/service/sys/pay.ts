import req from '@/utils/request'

//租车
 
 /** 支付 POST /pay/wxpay */
 export async function wxpay(body?: any, options?: { [key: string]: any }) {
   return req('/pay/wxpay', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 路费 GET /lufei */
 export async function lufei(body?: any, options?: { [key: string]: any }) {
   return req('/lufei', {
     method: 'GET',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 商家余额提现 POST /pay/wxGetmoney */
 export async function wxGetmoney(body?: any, options?: { [key: string]: any }) {
   return req('/pay/wxGetmoney', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 支付 POST /pay/wxpayproduct */
 export async function wxpayproduct(body?: any, options?: { [key: string]: any }) {
   return req('/pay/wxpayproduct', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 






