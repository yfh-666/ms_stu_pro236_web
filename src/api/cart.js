import request from '@/utils/request'

// 采购端新增购物车中商品
export function productAdd(data) {
  return request({
    url: '/custom/user_product/add',
    method: 'put',
    headers: { 'Content-Type': 'application/json' },
    data: data
  })
}
// 采购端删除购物车中商品
export function productDelete(data) {
  return request({
    url: '/custom/user_product/delete',
    method: 'put',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: data
  })
}
// 采购端更新购物车中商品
export function productUpdate(data) {
  return request({
    url: '/custom/user_product/update',
    method: 'put',
    headers: { 'Content-Type': 'application/json' },
    data: data
  })
}

// 采购端获取购物车列表
export function listCart(data) {
  return request({
    url: '/custom/user_product/list',
    method: 'post',
    headers: { 'Content-Type': 'application/json' },
    data
  })
}

