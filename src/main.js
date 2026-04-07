import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import CustomerView from './views/CustomerView.vue'
import KitchenView from './views/KitchenView.vue'
import AdminView from './views/AdminView.vue'
import './assets/global.css'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: CustomerView },
    { path: '/kitchen', component: KitchenView },
    { path: '/admin', component: AdminView },
  ]
})

createApp(App).use(router).mount('#app')
