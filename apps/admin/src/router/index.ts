import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/pages/Login.vue'),
  },
  {
    path: '/',
    component: () => import('@/components/layout/AdminLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: () => import('@/pages/Dashboard.vue'),
      },
      {
        path: 'products',
        name: 'Products',
        component: () => import('@/pages/Products.vue'),
      },
      {
        path: 'products/:id',
        name: 'ProductEdit',
        component: () => import('@/pages/ProductEdit.vue'),
      },
      {
        path: 'categories',
        name: 'Categories',
        component: () => import('@/pages/Categories.vue'),
      },
      {
        path: 'orders',
        name: 'Orders',
        component: () => import('@/pages/Orders.vue'),
      },
      {
        path: 'users',
        name: 'Users',
        component: () => import('@/pages/Users.vue'),
      },
      {
        path: 'reviews',
        name: 'Reviews',
        // @ts-expect-error Reviews.vue implicit any
        component: () => import('@/pages/Reviews.vue'),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  
  if (to.meta.requiresAuth && !token) {
    next('/login');
  } else if (to.path === '/login' && token) {
    next('/');
  } else {
    next();
  }
});

export default router;