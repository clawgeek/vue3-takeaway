import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import Vant from 'vant'
import 'vant/lib/index.css'
import './assets/styles/global.less'

// 开发环境引入 mock 数据
if (import.meta.env.DEV) {
  import('./mock')
}

const app = createApp(App)
app.use(router)
app.use(store)
app.use(Vant)
app.mount('#app')
