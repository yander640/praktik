<template>
  <div>
    <!-- Заголовок -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Заказы</h1>
      <p class="text-gray-600">Управление заказами клиентов</p>
    </div>

    <!-- Фильтры -->
    <div class="card p-4 mb-6">
      <div class="flex flex-wrap gap-3">
        <button 
          v-for="status in ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled']" 
          :key="status"
          @click="statusFilter = status; loadOrders()"
          class="px-4 py-2 rounded-lg font-medium transition-all"
          :class="statusFilter === status ? 'bg-primary-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
        >
          {{ statusLabels[status] }}
        </button>
      </div>
    </div>

    <!-- Загрузка -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 6" :key="i" class="card p-6 animate-pulse">
        <div class="h-4 bg-gray-200 rounded w-32 mb-4"></div>
        <div class="h-8 bg-gray-200 rounded w-24 mb-2"></div>
        <div class="h-3 bg-gray-200 rounded w-40"></div>
      </div>
    </div>

    <!-- Заказы -->
    <div v-else-if="filteredOrders.length === 0" class="card p-12 text-center">
      <svg class="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
      <p class="text-lg font-medium text-gray-900 mb-2">Заказы не найдены</p>
      <p class="text-gray-500">Попробуйте изменить фильтр</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="order in filteredOrders" 
        :key="order._id"
        class="card p-6 hover:shadow-xl transition-all duration-300 cursor-pointer"
        @click="viewOrder(order)"
      >
        <!-- Номер и дата -->
        <div class="flex items-center justify-between mb-4">
          <div>
            <p class="text-sm text-gray-500">Заказ</p>
            <p class="font-bold text-lg text-gray-900">#{{ order._id.slice(-6).toUpperCase() }}</p>
          </div>
          <span 
            class="px-3 py-1 text-xs font-semibold rounded-full"
            :class="statusBadgeClass(order.status)"
          >
            {{ statusLabel(order.status) }}
          </span>
        </div>

        <!-- Клиент -->
        <div class="mb-4 pb-4 border-b border-gray-100">
          <div class="flex items-center gap-3">
            <div class="flex items-center justify-center w-10 h-10 bg-secondary-100 rounded-full text-secondary-700 font-medium">
              {{ (order.userId?.name || 'Г').charAt(0) }}
            </div>
            <div>
              <p class="font-medium text-gray-900">{{ order.userId?.name || 'Гость' }}</p>
              <p class="text-sm text-gray-500">{{ order.userId?.email || 'Без email' }}</p>
            </div>
          </div>
        </div>

        <!-- Сумма и товары -->
        <div class="space-y-2 mb-4">
          <div class="flex justify-between text-sm">
            <span class="text-gray-600">Сумма:</span>
            <span class="font-bold text-lg text-gray-900">{{ formatPrice(order.totalAmount) }} ₽</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-gray-600">Товаров:</span>
            <span class="font-medium">{{ order.items?.length || 0 }}</span>
          </div>
        </div>

        <!-- Дата -->
        <div class="pt-4 border-t border-gray-100 text-sm text-gray-500">
          <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {{ formatDate(order.createdAt) }}
        </div>

        <!-- Действия -->
        <div v-if="order.status === 'pending'" class="mt-4 pt-4 border-t border-gray-100 flex gap-2">
          <button 
            @click.stop="cancelOrder(order._id)"
            class="flex-1 btn btn-warning text-sm"
          >
            Отменить
          </button>
          <button 
            @click.stop="deleteOrder(order._id)"
            class="flex-1 btn btn-danger text-sm"
            :disabled="deletingId === order._id"
          >
            {{ deletingId === order._id ? '...' : 'Удалить' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Модальное окно заказа -->
    <div v-if="selectedOrder" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" @click="selectedOrder = null">
      <div class="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" @click.stop>
        <!-- Заголовок -->
        <div class="p-6 border-b border-gray-200">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-2xl font-bold text-gray-900">Заказ #{{ selectedOrder._id.slice(-6).toUpperCase() }}</h2>
              <p class="text-sm text-gray-500 mt-1">{{ formatDate(selectedOrder.createdAt) }}</p>
            </div>
            <button @click="selectedOrder = null" class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Содержимое -->
        <div class="p-6 space-y-6">
          <!-- Информация о клиенте -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-sm text-gray-500 mb-1">Клиент</p>
              <p class="font-medium">{{ selectedOrder.userId?.name || 'Гость' }}</p>
              <p class="text-sm text-gray-600">{{ selectedOrder.userId?.email }}</p>
            </div>
            <div>
              <p class="text-sm text-gray-500 mb-1">Статус</p>
              <span :class="statusBadgeClass(selectedOrder.status)" class="px-3 py-1 text-sm font-medium rounded-full">
                {{ statusLabel(selectedOrder.status) }}
              </span>
            </div>
          </div>

          <!-- Адрес -->
          <div v-if="selectedOrder.shippingAddress">
            <p class="text-sm text-gray-500 mb-2">Адрес доставки</p>
            <div class="bg-gray-50 p-4 rounded-lg">
              <p class="font-medium">
                {{ selectedOrder.shippingAddress.street }}, {{ selectedOrder.shippingAddress.city }}
              </p>
              <p class="text-sm text-gray-600">{{ selectedOrder.shippingAddress.zipCode }}</p>
            </div>
          </div>

          <!-- Товары -->
          <div>
            <p class="text-sm text-gray-500 mb-3">Товары в заказе</p>
            <div class="space-y-3">
              <div v-for="(item, index) in selectedOrder.items" :key="index" class="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div class="flex-1">
                  <p class="font-medium text-gray-900">{{ item.name }}</p>
                  <p class="text-sm text-gray-500">Кол-во: {{ item.quantity }} × {{ formatPrice(item.price) }} ₽</p>
                </div>
                <p class="font-bold text-gray-900">{{ formatPrice(item.price * item.quantity) }} ₽</p>
              </div>
            </div>
          </div>

          <!-- Итого -->
          <div class="bg-primary-50 p-4 rounded-lg">
            <div class="flex justify-between items-center">
              <span class="text-lg font-semibold text-gray-900">Итого:</span>
              <span class="text-2xl font-bold text-primary-700">{{ formatPrice(selectedOrder.totalAmount) }} ₽</span>
            </div>
          </div>
        </div>

        <!-- Футер -->
        <div class="p-6 border-t border-gray-200 flex gap-3">
          <button @click="selectedOrder = null" class="flex-1 btn btn-secondary">Закрыть</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';

const orders = ref<any[]>([]);
const statusFilter = ref('all');
const selectedOrder = ref<any>(null);
const deletingId = ref<string | null>(null);
const loading = ref(true);

const statusLabels: Record<string, string> = {
  all: 'Все',
  pending: 'Ожидает',
  processing: 'В обработке',
  shipped: 'Отправлен',
  delivered: 'Доставлен',
  cancelled: 'Отменён'
};

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function statusLabel(status: string): string {
  return statusLabels[status] || status;
}

function statusBadgeClass(status: string): string {
  const classes: Record<string, string> = {
    pending: 'bg-amber-100 text-amber-700',
    processing: 'bg-blue-100 text-blue-700',
    shipped: 'bg-purple-100 text-purple-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700'
  };
  return classes[status] || 'bg-gray-100 text-gray-700';
}

const filteredOrders = computed(() => {
  if (statusFilter.value === 'all') return orders.value;
  return orders.value.filter(o => o.status === statusFilter.value);
});

async function loadOrders() {
  loading.value = true;
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get('/api/orders', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (response.data.success) {
      orders.value = response.data.data;
    }
  } catch (error) {
    console.error('Error loading orders:', error);
  } finally {
    loading.value = false;
  }
}

async function deleteOrder(id: string) {
  if (!confirm('Вы уверены, что хотите удалить этот заказ?')) return;

  deletingId.value = id;
  const token = localStorage.getItem('token');
  try {
    await axios.delete(`/api/orders/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    await loadOrders();
  } catch (error) {
    console.error('Error deleting order:', error);
  } finally {
    deletingId.value = null;
  }
}

async function cancelOrder(id: string) {
  if (!confirm('Вы уверены, что хотите отменить этот заказ?')) return;

  const token = localStorage.getItem('token');
  try {
    await axios.put(`/api/orders/${id}/status`, { status: 'cancelled' }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    await loadOrders();
  } catch (error) {
    console.error('Error cancelling order:', error);
  }
}

function viewOrder(order: any) {
  selectedOrder.value = order;
}

onMounted(loadOrders);
</script>
