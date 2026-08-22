import req from '@/utils/request'
//评价

/** 发布评论 POST /review/add */
export async function reviewAdd(body?: any, options?: { [key: string]: any }) {
  return req('/review/add', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}
/** 评论列表 POST /review/index */
export async function reviewIndex(body?: any, options?: { [key: string]: any }) {
  return req('/review/index', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}

/** 删除评论 POST /review/delete */
export async function reviewDelete(body?: any, options?: { [key: string]: any }) {
  return req('/review/delete', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}

/** 编辑评论 POST /review/edit */
export async function reviewEdit(body?: any, options?: { [key: string]: any }) {
  return req('/review/edit', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}