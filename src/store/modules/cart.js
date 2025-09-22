import {
    listCart, productUpdate, productDelete
} from '@/api/cart';
import Vue from 'vue';
const cart = {
    namespaced: true,
    state: {
        list: [],        // 购物车列表
        total: 0,        // 商品总数
        loading: false,  // 加载状态
        queryParams: {
            pageNum: 1,
            pageSize: 10,
        }
    },

    mutations: {
        SET_LIST: (state, list) => {
            state.list = list
        },
        SET_TOTAL: (state, total) => {
            state.total = total
        },
        SET_LOADING: (state, loading) => {
            state.loading = loading
        },
        SET_QUERY_PARAMS: (state, params) => {
            state.queryParams = params
        },
        UPDATE_ITEM: (state, { id, number }) => {
            const item = state.list.find(i => i.id === id)
            if (item) item.number = number
        },
        REMOVE_ITEM: (state, id) => {
            state.list = state.list.filter(i => i.id !== id)
        }
    },
    actions: {
        // 查询购物车列表
        cartList({ commit, state }) {
            commit('SET_LOADING', true)
            return new Promise((resolve, reject) => {
                listCart(state.queryParams)
                    .then(response => {
                        commit('SET_LIST', response.rows)
                        commit('SET_TOTAL', response.total)
                        resolve(response)
                    })
                    .catch(error => {
                        reject(error)
                    })
                    .finally(() => {
                        commit('SET_LOADING', false)
                    })
            })
        },

        // 修改商品数量
        updateCartItem({ commit }, data) {
            return new Promise((resolve, reject) => {
                productUpdate(data)
                    .then((res) => {
                        Vue.prototype.$message.success(res.data);
                        commit('UPDATE_ITEM', data)
                        resolve()
                    })
                    .catch(error => {
                        reject(error)
                    })
            })
        },

        // 删除商品
        removeCartItem({ commit }, itemId) {
            return new Promise((resolve, reject) => {
                productDelete(itemId)
                    .then((res) => {
                        commit('REMOVE_ITEM', itemId)
                        Vue.prototype.$message.success(res.msg);
                        resolve()
                    })
                    .catch(error => {
                        reject(error)
                    })
            })
        }
    }
}
export default cart