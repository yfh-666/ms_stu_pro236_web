import request from '@/utils/request'
// 登录方法
export function login(username, password) {
  const data = {
    username,
    password,
  }
  return request({
    url: '/custom/user/login',
    headers: {
      isToken: false,
      repeatSubmit: false
    },
    method: 'post',
    data: data
  })
}

// 注册方法
export function register(data) {
  return request({
    url: '/custom/user/register',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}

// 获取用户详细信息
export function getInfo() {
  return request({
    url: '/custom/user/detail',
    method: 'get',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  })
}