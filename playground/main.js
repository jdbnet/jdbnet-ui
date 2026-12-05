import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { JdbnetUI } from '@jdbnet/ui'
import App from './App.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: App },
    { path: '/library', component: App },
  ],
})

createApp(App).use(router).use(JdbnetUI).mount('#app')
