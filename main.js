import App from './App'
import './style.scss'

import share from '@/wxShare.js'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif


// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  app.mixin(share)
  return {
    app
  }
}
// #endif

//#ifdef MP-WEIXIN
 const miniShopPlugin = requirePlugin('mini-shop-plugin')
 miniShopPlugin.initHomePath('/pages/homepage/homepage')
//#endif