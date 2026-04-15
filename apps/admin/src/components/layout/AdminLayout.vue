<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Верхняя панель -->
    <header class="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div class="max-w-full mx-auto px-6">
        <div class="flex items-center justify-between h-16">
          <!-- Логотип -->
          <div class="flex items-center gap-3">
            <div class="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-lg shadow-md">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h1 class="text-xl font-bold text-gray-900">Владимир-мебель</h1>
              <p class="text-xs text-gray-500">Панель управления</p>
            </div>
          </div>

          <!-- Правая часть -->
          <div class="flex items-center gap-4">
            <!-- Уведомления -->
            <button class="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <!-- Профиль пользователя -->
            <div class="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div class="flex items-center justify-center w-9 h-9 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-full text-white font-medium text-sm">
                {{ authStore.user?.name?.charAt(0) || 'A' }}
              </div>
              <div class="hidden md:block">
                <p class="text-sm font-medium text-gray-900">{{ authStore.user?.name || 'Администратор' }}</p>
                <p class="text-xs text-gray-500">{{ authStore.user?.email || 'admin@vladimir-mebel.ru' }}</p>
              </div>
              <button 
                @click="logout"
                class="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Выйти"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>

    <div class="flex">
      <!-- Боковое меню -->
      <aside class="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-4rem)] sticky top-16 shadow-sm">
        <nav class="p-4 space-y-1">
          <router-link 
            to="/" 
            class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group"
            :class="$route.path === '/' ? 'bg-primary-50 text-primary-700 font-medium shadow-sm' : 'text-gray-700 hover:bg-gray-50'"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>Дашборд</span>
          </router-link>

          <router-link 
            to="/products" 
            class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group"
            :class="$route.path.startsWith('/products') ? 'bg-primary-50 text-primary-700 font-medium shadow-sm' : 'text-gray-700 hover:bg-gray-50'"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <span>Товары</span>
            <span class="ml-auto bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">{{ stats.products }}</span>
          </router-link>

          <router-link 
            to="/categories" 
            class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group"
            :class="$route.path.startsWith('/categories') ? 'bg-primary-50 text-primary-700 font-medium shadow-sm' : 'text-gray-700 hover:bg-gray-50'"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            <span>Категории</span>
          </router-link>

          <router-link 
            to="/orders" 
            class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group"
            :class="$route.path.startsWith('/orders') ? 'bg-primary-50 text-primary-700 font-medium shadow-sm' : 'text-gray-700 hover:bg-gray-50'"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
            <span>Заказы</span>
            <span v-if="stats.pendingOrders > 0" class="ml-auto bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full font-medium">{{ stats.pendingOrders }} новых</span>
          </router-link>

          <router-link 
            to="/users" 
            class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group"
            :class="$route.path.startsWith('/users') ? 'bg-primary-50 text-primary-700 font-medium shadow-sm' : 'text-gray-700 hover:bg-gray-50'"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span>Пользователи</span>
          </router-link>

          <router-link 
            to="/reviews" 
            class="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group"
            :class="$route.path.startsWith('/reviews') ? 'bg-primary-50 text-primary-700 font-medium shadow-sm' : 'text-gray-700 hover:bg-gray-50'"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span>Отзывы</span>
          </router-link>

          <!-- Разделитель -->
          <div class="pt-4 mt-4 border-t border-gray-200">
            <p class="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Настройки</p>
            <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-all duration-200">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Настройки сайта</span>
            </a>
          </div>
        </nav>
      </aside>

      <!-- Основной контент -->
      <main class="flex-1 p-8">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import axios from 'axios';

const router = useRouter();
const authStore = useAuthStore();

const stats = ref({
  products: 0,
  pendingOrders: 0
});

function logout() {
  authStore.logout();
  router.push('/login');
}

onMounted(async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get('/api/admin/stats', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (response.data.success) {
      stats.value.products = response.data.data.totalProducts || 0;
      stats.value.pendingOrders = response.data.data.pendingOrders || 0;
    }
  } catch (error) {
    console.error('Error loading stats:', error);
  }
});
</script>