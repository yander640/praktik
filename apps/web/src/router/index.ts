import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/components/layout/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/pages/Home.vue'),
        meta: { breadcrumb: 'Главная' },
      },
      {
        path: 'products',
        name: 'Products',
        component: () => import('@/pages/Products.vue'),
        meta: { breadcrumb: 'Каталог' },
      },
      {
        path: 'products/:id',
        name: 'ProductDetail',
        component: () => import('@/pages/ProductDetail.vue'),
        meta: { breadcrumb: 'Товар' },
      },
      {
        path: 'cart',
        name: 'Cart',
        component: () => import('@/pages/Cart.vue'),
        meta: { breadcrumb: 'Корзина' },
      },
      {
        path: 'checkout',
        name: 'Checkout',
        component: () => import('@/pages/Checkout.vue'),
        meta: { requiresAuth: true, breadcrumb: 'Оформление заказа' },
      },
      {
        path: 'login',
        name: 'Login',
        component: () => import('@/pages/Login.vue'),
        meta: { breadcrumb: 'Вход' },
      },
      {
        path: 'register',
        name: 'Register',
        component: () => import('@/pages/Register.vue'),
        meta: { breadcrumb: 'Регистрация' },
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/pages/Profile.vue'),
        meta: { requiresAuth: true, breadcrumb: 'Профиль' },
      },
      {
        path: 'orders',
        name: 'Orders',
        component: () => import('@/pages/Orders.vue'),
        meta: { requiresAuth: true, breadcrumb: 'Мои заказы' },
      },
      {
        path: 'about',
        name: 'About',
        component: () => import('@/pages/About.vue'),
        meta: { breadcrumb: 'О компании' },
      },
      {
        path: 'contacts',
        name: 'Contacts',
        component: () => import('@/pages/Contacts.vue'),
        meta: { breadcrumb: 'Контакты' },
      },
      {
        path: 'delivery',
        name: 'Delivery',
        component: () => import('@/pages/Delivery.vue'),
        meta: { breadcrumb: 'Доставка и оплата' },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/pages/NotFound.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

export default router;