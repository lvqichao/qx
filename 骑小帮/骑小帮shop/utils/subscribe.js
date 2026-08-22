export const ORDER_SUBSCRIBE_TEMPLATE_ID = 'TTV7s2P845o2B5K3wGaUPFUDd5oZBfUtuDnEsmaX0bo'

export function requestOrderSubscribeMessage() {
  return new Promise((resolve) => {
    if (!uni.requestSubscribeMessage) {
      resolve({ ok: false, reason: 'requestSubscribeMessage unavailable' })
      return
    }

    uni.requestSubscribeMessage({
      tmplIds: [ORDER_SUBSCRIBE_TEMPLATE_ID],
      success: (res) => {
        console.log('订单订阅授权结果:', res)
        resolve({ ok: true, result: res })
      },
      fail: (err) => {
        console.warn('订单订阅授权失败:', err)
        resolve({ ok: false, reason: err })
      }
    })
  })
}