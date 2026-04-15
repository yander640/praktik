<template>
  <div>
    <!-- Заголовок -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Добро пожаловать! 👋</h1>
      <p class="text-gray-600">Вот что происходит с вашим магазином сегодня.</p>
    </div>

    <!-- Статистика -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div v-for="i in 4" :key="i" class="card p-6 animate-pulse">
        <div class="flex items-center justify-between mb-4">
          <div class="h-4 bg-gray-200 rounded w-24"></div>
          <div class="h-10 w-10 bg-gray-200 rounded-lg"></div>
        </div>
        <div class="h-8 bg-gray-200 rounded w-20 mb-2"></div>
        <div class="h-3 bg-gray-200 rounded w-32"></div>
      </div>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <!-- Товары -->
      <div class="card p-6 hover:shadow-lg transition-shadow duration-300 border-l-4 border-primary-500">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-medium text-gray-600 uppercase tracking-wide">Товары</h3>
          <div class="flex items-center justify-center w-10 h-10 bg-primary-100 rounded-lg">
            <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        </div>
        <p class="text-3xl font-bold text-gray-900 mb-1">{{ stats.totalProducts }}</p>
        <p class="text-sm text-gray-500">
          <span class="text-green-600 font-medium">
            <svg class="w-4 h-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            +{{ stats.newProductsThisWeek || 0 }}
          </span>
          на этой неделе
        </p>
      </div>

      <!-- Заказы -->
      <div class="card p-6 hover:shadow-lg transition-shadow duration-300 border-l-4 border-amber-500">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-medium text-gray-600 uppercase tracking-wide">Заказы</h3>
          <div class="flex items-center justify-center w-10 h-10 bg-amber-100 rounded-lg">
            <svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
        </div>
        <p class="text-3xl font-bold text-gray-900 mb-1">{{ stats.totalOrders }}</p>
        <p class="text-sm text-gray-500">
          <span class="text-amber-600 font-medium">{{ stats.pendingOrders || 0 }}</span>
          ожидают обработки
        </p>
      </div>

      <!-- Пользователи -->
      <div class="card p-6 hover:shadow-lg transition-shadow duration-300 border-l-4 border-secondary-500">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-medium text-gray-600 uppercase tracking-wide">Пользователи</h3>
          <div class="flex items-center justify-center w-10 h-10 bg-secondary-100 rounded-lg">
            <svg class="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        </div>
        <p class="text-3xl font-bold text-gray-900 mb-1">{{ stats.totalUsers }}</p>
        <p class="text-sm text-gray-500">
          <span class="text-green-600 font-medium">+{{ stats.newUsersThisWeek || 0 }}</span>
          новых на этой неделе
        </p>
      </div>

      <!-- Выручка -->
      <div class="card p-6 hover:shadow-lg transition-shadow duration-300 border-l-4 border-green-500">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-medium text-gray-600 uppercase tracking-wide">Выручка</h3>
          <div class="flex items-center justify-center w-10 h-10 bg-green-100 rounded-lg">
            <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 12h.01M13 12h.01M14 12h.01M15 12h.01M16 12h.01" />
            </svg>
          </div>
        </div>
        <p class="text-3xl font-bold text-gray-900 mb-1">{{ formatPrice(stats.totalRevenue) }} ₽</p>
        <p class="text-sm text-gray-500">
          <span class="text-green-600 font-medium">+{{ stats.revenueGrowth || 0 }}%</span>
          рост за месяц
        </p>
      </div>
    </div>

    <!-- Дополнительная статистика -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Последние заказы -->
      <div class="card">
        <div class="p-6 border-b border-gray-200">
          <div class="flex items-center justify-between mb-2">
            <h3 class="text-lg font-semibold text-gray-900">Последние заказы</h3>
            <router-link to="/orders" class="text-sm text-primary-600 hover:text-primary-700 font-medium">
              Все заказы →
            </router-link>
          </div>
        </div>
        <div class="p-6">
          <div v-if="loading" class="space-y-4">
            <div v-for="i in 3" :key="i" class="flex items-center justify-between animate-pulse">
              <div class="flex-1">
                <div class="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                <div class="h-3 bg-gray-200 rounded w-24"></div>
              </div>
              <div class="h-6 bg-gray-200 rounded-full w-20"></div>
            </div>
          </div>
          <div v-else-if="recentOrders.length > 0" class="space-y-4">
            <div v-for="order in recentOrders" :key="order._id" class="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div>
                <p class="font-medium text-gray-900">Заказ #{{ String(order._id).slice(-6) }}</p>
                <p class="text-sm text-gray-500">{{ formatDate(order.createdAt) }}</p>
              </div>
              <div class="text-right">
                <p class="font-semibold text-gray-900">{{ formatPrice(order.totalAmount) }} ₽</p>
                <span 
                  class="inline-block px-2 py-1 text-xs font-medium rounded-full"
                  :class="{
                    'bg-amber-100 text-amber-700': order.status === 'pending',
                    'bg-blue-100 text-blue-700': order.status === 'processing',
                    'bg-green-100 text-green-700': order.status === 'completed',
                    'bg-red-100 text-red-700': order.status === 'cancelled'
                  }"
                >
                  {{ getStatusText(order.status) }}
                </span>
              </div>
            </div>
          </div>
          <div v-else class="text-center py-8 text-gray-500">
            <svg class="mx-auto h-12 w-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p>Заказов пока нет</p>
          </div>
        </div>
      </div>

      <!-- Популярные товары -->
      <div class="card">
        <div class="p-6 border-b border-gray-200">
          <div class="flex items-center justify-between mb-2">
            <h3 class="text-lg font-semibold text-gray-900">Популярные товары</h3>
            <router-link to="/products" class="text-sm text-primary-600 hover:text-primary-700 font-medium">
              Все товары →
            </router-link>
          </div>
        </div>
        <div class="p-6">
          <div v-if="loading" class="space-y-4">
            <div v-for="i in 3" :key="i" class="flex items-center gap-4 animate-pulse">
              <div class="w-12 h-12 bg-gray-200 rounded"></div>
              <div class="flex-1">
                <div class="h-4 bg-gray-200 rounded w-40 mb-2"></div>
                <div class="h-3 bg-gray-200 rounded w-24"></div>
              </div>
            </div>
          </div>
          <div v-else-if="topProducts.length > 0" class="space-y-4">
            <div v-for="(product, index) in topProducts" :key="product._id" class="flex items-center gap-4 py-3 border-b border-gray-100 last:border-0">
              <div class="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full text-sm font-bold text-gray-600">
                {{ index + 1 }}
              </div>
              <div class="flex-1">
                <p class="font-medium text-gray-900">{{ product.name }}</p>
                <p class="text-sm text-gray-500">{{ formatPrice(product.price) }} ₽</p>
              </div>
              <div class="text-right">
                <p class="text-sm font-medium text-gray-900">{{ product.views || 0 }} просмотров</p>
              </div>
            </div>
          </div>
          <div v-else class="text-center py-8 text-gray-500">
            <svg class="mx-auto h-12 w-12 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <p>Товары не добавлены</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';

const loading = ref(true);
const stats = ref({ 
  totalProducts: 0, 
  totalOrders: 0, 
  totalUsers: 0, 
  totalRevenue: 0,
  newProductsThisWeek: 0,
  newUsersThisWeek: 0,
  pendingOrders: 0,
  revenueGrowth: 0
});
const recentOrders = ref<any[]>([]);
const topProducts = ref<any[]>([]);

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('ru-RU', { 
    day: 'numeric', 
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function getStatusText(status: string): string {
  const statusMap: Record<string, string> = {
    pending: 'Ожидает',
    processing: 'В работе',
    completed: 'Завершен',
    cancelled: 'Отменен'
  };
  return statusMap[status] || status;
}

onMounted(async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get('/api/admin/stats', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (response.data.success) {
      stats.value = {
        ...stats.value,
        ...response.data.data
      };
      recentOrders.value = response.data.data.recentOrders || [];
      topProducts.value = response.data.data.topProducts || [];
    }
  } catch (error) {
    console.error('Error loading stats:', error);
  } finally {
    loading.value = false;
  }
});
</script>