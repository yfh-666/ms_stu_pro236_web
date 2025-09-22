import request from '@/utils/request'

// 查询订单列表
export function listOrder(data) {
  return request({
    url: '/custom/order/list',
    method: 'post',
    headers: { 'Content-Type': 'application/json' },
    data
  })
}

// 添加订单
export function addOrder(data) {
  return request({
    url: '/custom/order/add',
    method: 'post',
    headers: { 'Content-Type': 'application/json' },
    data
  })
}
// 采购端跳转支付页面
export function orderPay(data) {
  return request({
    url: '/custom/order/pay',
    method: 'post',
    headers: { 'Content-Type': 'application/json' },
    data
  })
}
// 采购端跳转支付页面(重新支付)
export function orderRepay(data) {
  return request({
    url: '/custom/order/repay',
    method: 'post',
    headers: { 'Content-Type': 'application/json' },
    data
  })
}
// 采购端修改订单状态
export function updateStatus(data) {
  return request({
      url: '/custom/order/update/status',
      method: 'put',
      headers: { 'Content-Type': 'application/json' },
      data: data
  })
}
// 取消订单
// export function delCartItem(itemId) {
//   return request({
//     url: '/cart/remove/' + itemId,
//     method: 'delete'
//   })
// }