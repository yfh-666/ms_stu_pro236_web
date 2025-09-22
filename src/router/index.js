import Vue from 'vue'
import VueRouter from 'vue-router';
import { getToken } from '@/utils/auth';
import { Message } from 'element-ui';
Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/index/home'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: {
      title: '登录'
    },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/Register.vue'),
    meta: {
      title: '注册'
    },
  },
  {
    path: '/index',
    name: 'Index',
    component: () => import('@/views/Index.vue'),
    meta: {
      title: '首页'
    },
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/home/index.vue'),
        meta: {
          title: '首页'
        }
      },
      {
        path: 'product',
        name: 'Product',
        component: () => import('@/views/product/index.vue'),
        meta: {
          title: '市场中心'
        }
      },
      {
        path: 'notice',
        name: 'Notice',
        component: () => import('@/views/notice/index.vue'),
        meta: {
          title: '公告'
        }
      },
      {
        path: 'noticeDetail/:id',
        name: 'NoticeDetail',
        component: () => import('@/views/notice/detail.vue'),
        meta: {
          title: '公告详情'
        },
      },
      {
        path: 'productDetail/:id',
        name: 'ProductDetail',
        component: () => import('@/views/product/detail.vue'),
        meta: {
          title: '商品详情'
        },
      },
      {
        path: 'rate',
        name: 'Rate',
        component: () => import('@/views/product/rate.vue'),
        meta: {
          title: '评价'
        },
      },
      {
        path: 'shoppingCart',
        name: 'ShoppingCart',
        component: () => import('@/views/shoppingCart/index.vue'),
        meta: {
          title: '购物车'
        },
      },

      {
        path: 'my',
        name: 'My',
        component: () => import('@/views/my/index.vue'),
        meta: {
          title: '我的'
        },
        children: [
          {
            path: '/index/my',
            redirect: '/index/my/person'
          },
          {
            path: 'person',
            name: 'Person',
            component: () => import('@/views/my/person/index.vue'),
            meta: {
              title: '个人信息'
            }
          },
          {
            path: 'password',
            name: 'Password',
            component: () => import('@/views/my/person/password.vue'),
            meta: {
              title: '修改密码'
            }
          },
          {
            path: 'order',
            name: 'Order',
            component: () => import('@/views/my/order/index.vue'),
            meta: {
              title: '历史订单'
            }
          },
          {
            path: 'address',
            name: 'Address',
            component: () => import('@/views/my/address/index.vue'),
            meta: {
              title: '收货地址'
            }
          },
          {
            path: 'loginOut',
            name: 'LoginOut',
            component: () => import('@/views/my/loginOut.vue'),
            meta: {
              title: '退出登录'
            }
          },

        ]

      },
      {
        path: 'pay',
        name: 'Pay',
        component: () => import('@/views/my/order/pay.vue'),
        meta: {
          title: '支付订单'
        },
      },
    ]
  },
  {
    path: '/payMoney',
    name: 'Pay',
    component: () => import('@/views/my/order/payPage.vue'),
    meta: {
      title: '支付'
    },
  },
]



// 防止连续点击多次路由报错
let routerPush = VueRouter.prototype.push;
let routerReplace = VueRouter.prototype.replace;
// push
VueRouter.prototype.push = function push(location) {
  return routerPush.call(this, location).catch(err => err)
}
// replace
VueRouter.prototype.replace = function push(location) {
  return routerReplace.call(this, location).catch(err => err)
}

const router = new VueRouter({
  routes
})
// 全局前置守卫
router.beforeEach((to, from, next) => {
  const isLoggedIn = getToken() // 假设通过token判断是否登录，根据实际情况调整
  const allowedPathsName = ['Login', 'Register', 'Index', 'Home', 'Product', 'Notice', 'NoticeDetail', 'ProductDetail']; // 允许未登录访问的页面路径
  console.log(to);
  // next();
  if (isLoggedIn && to.name == 'Login') {
    
    next('/'); // 重定向到主页
  } else if (allowedPathsName.includes(to.name) || isLoggedIn) {
    next(); // 允许访问
  } else {
    Message('请先登录');
    next('/'); // 重定向到主页
  }
});

export default router
