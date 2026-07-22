import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import DashboardView from '../views/DashboardView.vue'
import ProductListView from '../views/ProductListView.vue'
import ProductTambahView from '../views/ProductTambahView.vue'
import ProductEditView from '../views/ProductEditView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView,
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardView,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/products',
      name: 'products',
      component: ProductListView,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/tambah',
      name: 'tambah',
      component: ProductTambahView,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/edit/:id',
      name: 'edit',
      component: ProductEditView,
      meta: {
        requiresAuth: true,
      },
    },
  ],
})

router.beforeEach((to, from, next) => {
  if (to.path === '/dashboard') {
    if (localStorage.getItem('username')) {
      next()
    } else {
      next('/')
    }
  } else if (to.path === '/login') {
    if (localStorage.getItem('username')) {
      next('/dashboard')
    } else {
      next()
    }
  } else if (to.path === '/register') {
    if (localStorage.getItem('username')) {
      next('/dashboard')
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
