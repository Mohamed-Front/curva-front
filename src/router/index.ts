

import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'



const routes: Array<RouteRecordRaw> = [
  {
    path: '/:catchAll(.*)',
    redirect: { name: 'dashboard' },
  },


  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', name: 'Home', component: () => import('../pages/admin/frontend/pages/home.vue') },
      { path: 'login', name: 'login', component: () => import('../pages/admin/frontend/pages/auth/login.vue') },
      { path: 'register', name: 'register', component: () => import('../pages/admin/frontend/pages/auth/register.vue') },
      { path: 'forget-password', name: 'forget-password', component: () => import('../pages/admin/frontend/pages/auth/forgetPassword.vue') },
      { path: 'reset-password', name: 'reset-password', component: () => import('../pages/admin/frontend/pages/auth/resetPassword.vue') },
      { path: 'otp', name: 'otp', component: () => import('../pages/admin/frontend/pages/auth/otp.vue') },
      { path: 'contact-us', name: 'contact', component: () => import('../pages/admin/frontend/pages/contact.vue') },
    ],
  },

  //  {
  //   name: 'home',
  //   path: '/',
  //   component: () => import('../pages/admin/frontend/pages/home.vue'),
  // },





]



const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    // Ensure the scroll happens and return the position
    const element = document.querySelector('.app-layout__page')
    if (element) {
      element.scrollTo(0, 0)
    }
    return { top: 0, left: 0 }
  },
  routes,
  linkExactActiveClass: '!text-primary !font-semibold',
})

export default router
