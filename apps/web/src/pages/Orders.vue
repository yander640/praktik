<template>
  <div class="py-8">
    <div class="container-custom">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">История заказов</h1>
      
      <div v-if="loading" class="flex justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>

      <div v-else-if="orders.length === 0" class="text-center py-12">
        <svg class="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <h3 class="text-lg font-medium text-gray-900 mb-2">У вас пока нет заказов</h3>
        <p class="text-gray-600 mb-6">Когда вы оформите заказ, он появится здесь</p>
        <router-link to="/products" class="btn btn-primary">
          Перейти к покупкам
        </router-link>
      </div>

      <div v-else class="space-y-6">
        <div
          v-for="order in orders"
          :key="(order as any)._id || order.createdAt"
          class="card p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
          @click="viewOrder(order)"
        >
          <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
            <div>
              <h3 class="text-lg font-semibold text-gray-900">Заказ #{{ ((order as any)._id || '').slice(-8) }}</h3>
              <p class="text-sm text-gray-600">{{ formatDate(order.createdAt) }}</p>
            </div>
            <div class="mt-2 md:mt-0 flex items-center gap-3">
              <span 
                class="px-3 py-1 rounded-full text-sm font-medium"
                :class="getStatusClass(order.status)"
              >
                {{ getStatusText(order.status) }}
              </span>
              <span class="text-lg font-bold text-primary-600">
                {{ formatPrice(order.totalAmount) }} ₽
              </span>
            </div>
          </div>

          <div class="border-t pt-4">
            <h4 class="font-medium text-gray-900 mb-3">Товары</h4>
            <div class="space-y-2">
              <div 
                v-for="(item, idx) in order.items" 
                :key="item.productId || idx"
                class="flex justify-between items-center text-sm"
              >
                <span class="text-gray-700">{{ item.name }} x {{ item.quantity }}</span>
                <span class="font-medium">{{ formatPrice(item.price * item.quantity) }} ₽</span>
              </div>
            </div>
          </div>

          <div class="border-t pt-4 mt-4">
            <h4 class="font-medium text-gray-900 mb-2">Адрес доставки</h4>
            <p class="text-sm text-gray-600">
              {{ order.shippingAddress.street }}, {{ order.shippingAddress.city }}, 
              {{ order.shippingAddress.zipCode }}, {{ order.shippingAddress.country }}
            </p>
          </div>

          <div class="border-t pt-4 mt-4">
            <h4 class="font-medium text-gray-900 mb-2">Способ оплаты</h4>
            <p class="text-sm text-gray-600">
              {{ order.paymentMethod === 'card' ? 'Банковская карта' : 'Наличные при получении' }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Модальное окно деталей заказа -->
    <div
      v-if="selectedOrder"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click="selectedOrder = null"
    >
      <div
        class="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        @click.stop
      >
        <!-- Заголовок -->
        <div class="p-6 border-b border-gray-200">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-2xl font-bold text-gray-900">
                Заказ #{{ ((selectedOrder as any)._id || '').slice(-8).toUpperCase() }}
              </h2>
              <p class="text-sm text-gray-500 mt-1">{{ formatDate(selectedOrder.createdAt) }}</p>
            </div>
            <button
              @click="selectedOrder = null"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Содержимое -->
        <div class="p-6 space-y-6">
          <!-- Статус -->
          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-500">Статус заказа</span>
            <span
              class="px-3 py-1 rounded-full text-sm font-medium"
              :class="getStatusClass(selectedOrder.status)"
            >
              {{ getStatusText(selectedOrder.status) }}
            </span>
          </div>

          <!-- Адрес доставки -->
          <div v-if="selectedOrder.shippingAddress">
            <p class="text-sm text-gray-500 mb-2">Адрес доставки</p>
            <div class="bg-gray-50 p-4 rounded-lg">
              <p class="font-medium">
                {{ selectedOrder.shippingAddress.street }}, {{ selectedOrder.shippingAddress.city }}
              </p>
              <p class="text-sm text-gray-600">
                {{ selectedOrder.shippingAddress.zipCode }}, {{ selectedOrder.shippingAddress.country }}
              </p>
            </div>
          </div>

          <!-- Способ оплаты -->
          <div>
            <p class="text-sm text-gray-500 mb-2">Способ оплаты</p>
            <p class="font-medium">
              {{ selectedOrder.paymentMethod === 'card' ? 'Банковская карта' : 'Наличные при получении' }}
            </p>
          </div>

          <!-- Товары -->
          <div>
            <p class="text-sm text-gray-500 mb-3">Товары в заказе</p>
            <div class="space-y-3">
              <div
                v-for="(item, index) in selectedOrder.items"
                :key="index"
                class="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
              >
                <div class="flex-1">
                  <p class="font-medium text-gray-900">{{ item.name }}</p>
                  <p class="text-sm text-gray-500">
                    Кол-во: {{ item.quantity }} × {{ formatPrice(item.price) }} ₽
                  </p>
                </div>
                <p class="font-bold text-gray-900">
                  {{ formatPrice(item.price * item.quantity) }} ₽
                </p>
              </div>
            </div>
          </div>

          <!-- Итого -->
          <div class="bg-primary-50 p-4 rounded-lg">
            <div class="flex justify-between items-center">
              <span class="text-lg font-semibold text-gray-900">Итого:</span>
              <span class="text-2xl font-bold text-primary-700">
                {{ formatPrice(selectedOrder.totalAmount) }} ₽
              </span>
            </div>
          </div>
        </div>

        <!-- Футер -->
        <div class="p-6 border-t border-gray-200">
          <button @click="selectedOrder = null" class="w-full btn btn-secondary">Закрыть</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ordersApi } from '@/api/orders';
import type { IOrder } from '@vladimir-mebel/shared-types';

const orders = ref<IOrder[]>([]);
const loading = ref(true);
const selectedOrder = ref<IOrder | null>(null);

function viewOrder(order: IOrder) {
  selectedOrder.value = order;
}

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getStatusClass(status: string): string {
  const classes: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };
  return classes[status] || 'bg-gray-100 text-gray-800';
}

function getStatusText(status: string): string {
  const texts: Record<string, string> = {
    pending: 'Ожидает обработки',
    processing: 'В обработке',
    shipped: 'Отправлен',
    delivered: 'Доставлен',
    cancelled: 'Отменён',
  };
  return texts[status] || status;
}

onMounted(async () => {
  try {
    const response = await ordersApi.getAll();
    orders.value = response.data || [];
  } catch (error) {
    console.error('Error fetching orders:', error);
  } finally {
    loading.value = false;
  }
});
</script>
