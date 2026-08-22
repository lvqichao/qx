import req from '@/utils/request'

export async function redpacketList(body?: any, options?: { [key: string]: any }) {
  return req('/redpacket/list', {
    method: 'POST',
    data: body || {},
    ...(options || {}),
  })
}

export async function redpacketReceive(body?: any, options?: { [key: string]: any }) {
  return req('/redpacket/receive', {
    method: 'POST',
    data: body || {},
    ...(options || {}),
  })
}

export async function redpacketMine(body?: any, options?: { [key: string]: any }) {
  return req('/redpacket/mine', {
    method: 'POST',
    data: body || {},
    ...(options || {}),
  })
}

export async function redpacketUsable(body?: any, options?: { [key: string]: any }) {
  return req('/redpacket/usable', {
    method: 'POST',
    data: body || {},
    ...(options || {}),
  })
}