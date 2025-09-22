import { login, getInfo } from '@/api/login'
import { getToken, setToken, removeToken } from '@/utils/auth'
import Vue from 'vue';
import router from '@/router'
const user = {
  namespaced: true,
  state: {
    token: getToken(),
    userId: '',
    userName: '',
    avatar: '',
  },
  mutations: {
    SET_TOKEN: (state, token) => {
      state.token = token
    },
    SET_ID: (state, userId) => {
      state.userId = userId
    },
    SET_NAME: (state, userName) => {
      state.userName = userName
    },
    SET_AVATAR: (state, avatar) => {
      state.avatar = avatar
    },
  },
  actions: {
    // 登录
    Login({ commit }, userInfo) {
      const username = userInfo.username.trim()
      const password = userInfo.password
      login(username, password).then(res => {
        // console.log(res);
        setToken(res.token)
        commit('SET_TOKEN', res.token)
        // 直接调用刷新页面
        window.location.reload();

        Vue.prototype.$message.success('操作成功');
      }).catch(error => {
        console.log('请求错误:', error); // 添加这行代码查看错误信息
      })
    },

    // 获取用户信息
    GetInfo({ commit, state }) {
      return new Promise((resolve, reject) => {
        getInfo().then(res => {
          if (res.data !== null) {
            const user = res.data
            const avatar = process.env.VUE_APP_BASE_API + user.avatar;
            commit('SET_ID', user.userId)
            commit('SET_NAME', user.userName)
            commit('SET_AVATAR', avatar)
            resolve(res)
          }
        }).catch(error => {
          reject(error)
        })
      })
    },

  },

}

export default user
