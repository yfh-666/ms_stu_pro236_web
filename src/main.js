import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import Tools from './utils/tools'
import '@/assets/style/index.scss' // global css
// 分页组件
import Pagination from "@/components/Pagination";
// 全局组件挂载
Vue.component('Pagination', Pagination)
/* 引入ElementUI */
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css';
import './assets/style/element-variables.scss';
Vue.use(ElementUI)

Vue.config.productionTip = false
Vue.prototype.$Tools = new Tools()

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
