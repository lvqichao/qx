import req from '@/utils/request'

//支付
 
 /** 支付 POST /pay/wxpay */
 export async function wxpay(body?: any, options?: { [key: string]: any }) {
   return req('/pay/wxpay', {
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
 

 






