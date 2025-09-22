import request from '@/utils/request'
// 用户头像上传
export function uploadAvatar(data) {
  return request({
    url: '/common/utils/avatar',
    method: 'post',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: data
  })
}
// 获取头像地址
export function avatar(query) {
  return request({
    url: '/common/utils/avatar',
    method: 'get',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    params: query
  })
}
// 采购端修改个人信息
export function userUpdate(data) {
  return request({
      url: '/custom/user/update',
      method: 'put',
      headers: { 'Content-Type': 'application/json' },
      data: data
  })
}