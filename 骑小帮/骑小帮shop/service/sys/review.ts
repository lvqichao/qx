import req from '@/utils/request'
//评价

/** 评论列表 POST /review/index */
export async function reviewIndex(body?: any, options?: { [key: string]: any }) {
  return req('/review/index', {
    method: 'POST',
    data: (body || {}),
    ...(options || {}),
  })
}