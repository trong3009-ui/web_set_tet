import { createRouter, createWebHistory } from 'vue-router'

// Import các trang
const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/web/Home.vue')
  },
  {
    path: '/wine',
    name: 'Wine',
    component: () => import('../views/web/Wine.vue')
  },
  {
    path: '/coffee',
    name: 'Coffee',
    component: () => import('../views/web/Coffee.vue')
  },
  {
    path: '/cake',
    name: 'Cake',
    component: () => import('../views/web/Cake.vue')
  },
  {
    path: '/candy',
    name: 'Candy',
    component: () => import('../views/web/Candy.vue')
  },
  {
    path: '/nuts',
    name: 'Nuts',
    component: () => import('../views/web/Nuts.vue')
  },
  {
    path: '/gift',
    name: 'Gift',
    component: () => import('../views/web/Gift.vue')
  },
  {
    path: '/empty',
    name: 'Empty',
    component: () => import('../views/web/Empty.vue')
  },
  {
    path: '/mix',
    name: 'GiftBuilder',
    component: () => import('../views/web/GiftBuilder.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    return { top: 0 }
  }
})

export default router