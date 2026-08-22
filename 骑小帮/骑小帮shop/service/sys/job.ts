import req from '@/utils/request'
//用工招聘

/** 招聘种类 POST /job/jobtypelist */
export async function jobtypelist(body?: any, options?: { [key: string]: any }) {
  return req('/job/jobtypelist', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}

/** 发布招聘信息 POST /job/publish */
export async function jobPublish(body?: any, options?: { [key: string]: any }) {
  return req('/job/publish', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 招聘信息列表 GET /job/list */
export async function jobList(body?: any, options?: { [key: string]: any }) {
  return req('/job/list', {
    method: 'GET',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 查看自己发布的招聘信息列表 POST /job/myList */
export async function jobMyList(body?: any, options?: { [key: string]: any }) {
  return req('/job/myList', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 招聘信息详情 POST /job/info */
export async function jobInfo(body?: any, options?: { [key: string]: any }) {
  return req('/job/info', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 删除招聘信息 POST /job/delete */
export async function jobDelete(body?: any, options?: { [key: string]: any }) {
  return req('/job/delete', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
 
 /** 编辑招聘信息 POST /job/edit */
 export async function jobEdit(body?: any, options?: { [key: string]: any }) {
   return req('/job/edit', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 /** 申请招聘信息 POST /job/apply */
 export async function jobApply(body?: any, options?: { [key: string]: any }) {
   return req('/job/apply', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 } 
 // 应聘申请列表
 export async function applylist(body?: any, options?: { [key: string]: any }) {
   return req('/job/applylist', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 } 
 // 应聘申请已读
 export async function applyRead(body?: any, options?: { [key: string]: any }) {
   return req('/job/read', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 // 删除已读应聘申请
 export async function applyDelete(body?: any, options?: { [key: string]: any }) {
   return req('/job/applydelete', {
     method: 'POST',
     data: (body || {}),
     ...(options || {}),
   })
 }
 