import req from '@/utils/request'

//租车
 
 /** 租车列表 GET /let/shoplist */
 export async function shoplist(body?: any, options?: { [key: string]: any }) {
   return req('/let/shoplist', {
     method: 'GET',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 发布租车信息 POST /let/create */
 export async function createChe(body?: any, options?: { [key: string]: any }) {
   return req('/let/create', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 租车信息详情 POST /let/show */
 export async function showChe(body?: any, options?: { [key: string]: any }) {
   return req('/let/show', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 租车信息删除 POST /let/delete */
 export async function deleteChe(body?: any, options?: { [key: string]: any }) {
   return req('/let/delete', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 租车信息修改 POST /let/edit */
 export async function editChe(body?: any, options?: { [key: string]: any }) {
   return req('/let/edit', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 查看自己发布的租车列表 POST /Let/ownlist */
 export async function ownList(body?: any, options?: { [key: string]: any }) {
   return req('/let/ownList', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 






