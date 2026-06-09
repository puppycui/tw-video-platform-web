import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue')
  },
  {
    path: '/',
    component: () => import('@/views/Layout.vue'),
    redirect: '/theme',
    children: [
      {
        path: 'theme',
        name: 'Theme',
        component: () => import('@/views/Theme.vue')
      },
      {
        path: 'theme/:id',
        name: 'ThemeDetail',
        component: () => import('@/views/ThemeDetail.vue')
      },
      {
        path: 'template',
        name: 'Template',
        component: () => import('@/views/Template.vue')
      },
      {
        path: 'my-template',
        name: 'MyTemplate',
        component: () => import('@/views/MyTemplate.vue')
      },
      {
        path: 'script-generate',
        name: 'ScriptGenerate',
        component: () => import('@/views/ScriptGenerate.vue')
      },
      {
        path: 'script-set',
        name: 'ScriptSet',
        component: () => import('@/views/ScriptSet.vue')
      },
      {
        path: 'video-generate',
        name: 'VideoGenerate',
        component: () => import('@/views/VideoGenerate.vue')
      },
      {
        path: 'image-manager',
        name: 'ImageManager',
        component: () => import('@/views/ImageManager.vue')
      },
      {
        path: 'audio-manager',
        name: 'AudioManager',
        component: () => import('@/views/AudioManager.vue')
      },
      {
        path: 'video-manager',
        name: 'VideoManager',
        component: () => import('@/views/VideoManager.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore()
  
  if (to.meta.requiresAuth !== false && to.path !== '/login' && !userStore.isLoggedIn) {
    next('/login')
  } else if (to.path === '/login' && userStore.isLoggedIn) {
    next('/')
  } else {
    next()
  }
})

export default router
