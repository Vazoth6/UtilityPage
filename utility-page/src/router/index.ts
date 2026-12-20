import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { 
      path: '/home',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/tools/:category/:tool',
      name: 'tool',
      component: () => import('../views/ToolView.vue'),
    },
  ],
})

export default router
