<template>
  <div>
    <!-- Заголовок и действия -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Товары</h1>
        <p class="text-gray-600">Управление ассортиментом товаров</p>
      </div>
      <button @click="showCreateModal = true" class="btn btn-primary shadow-lg">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Добавить товар
      </button>
    </div>

    <!-- Поиск и фильтры -->
    <div class="card p-4 mb-6">
      <div class="flex flex-col md:flex-row gap-4">
        <div class="flex-1">
          <div class="relative">
            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input 
              v-model="searchQuery"
              @input="debounceSearch"
              type="text"
              placeholder="Поиск по названию или описанию..."
              class="input pl-10"
            />
          </div>
        </div>
        <select v-model="categoryFilter" @change="loadProducts" class="input w-full md:w-48">
          <option value="">Все категории</option>
          <option v-for="category in categories" :key="category._id" :value="category._id">
            {{ category.name }}
          </option>
        </select>
        <select v-model="stockFilter" @change="loadProducts" class="input w-full md:w-40">
          <option value="">Все</option>
          <option value="true">В наличии</option>
          <option value="false">Нет в наличии</option>
        </select>
      </div>
    </div>

    <!-- Статистика -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div class="card p-4 border-l-4 border-primary-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Всего товаров</p>
            <p class="text-2xl font-bold text-gray-900">{{ products.length }}</p>
          </div>
          <div class="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg">
            <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        </div>
      </div>
      <div class="card p-4 border-l-4 border-green-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">В наличии</p>
            <p class="text-2xl font-bold text-green-600">{{ inStockCount }}</p>
          </div>
          <div class="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg">
            <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>
      <div class="card p-4 border-l-4 border-red-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Нет в наличии</p>
            <p class="text-2xl font-bold text-red-600">{{ outOfStockCount }}</p>
          </div>
          <div class="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg">
            <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Список товаров -->
    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      <p class="mt-4 text-gray-600">Загрузка товаров...</p>
    </div>

    <div v-else-if="filteredProducts.length === 0" class="card p-12 text-center">
      <svg class="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
      </svg>
      <p class="text-lg font-medium text-gray-900 mb-2">Товары не найдены</p>
      <p class="text-gray-500 mb-4">Попробуйте изменить параметры поиска</p>
      <button @click="showCreateModal = true" class="btn btn-primary">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Добавить первый товар
      </button>
    </div>

    <!-- Карточки товаров -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="product in filteredProducts" 
        :key="product._id"
        class="card overflow-hidden hover:shadow-xl transition-all duration-300 group"
      >
        <!-- Изображение -->
        <div class="relative h-48 bg-gray-100 overflow-hidden">
          <img
            v-if="product.images && product.images[0]"
            :src="getFullImageUrl(product.images[0])"
            :alt="product.name"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            @error="onImageError"
          />
          <div v-else class="w-full h-full flex items-center justify-center">
            <svg class="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          
          <!-- Бейджи -->
          <div class="absolute top-3 right-3 flex flex-col gap-2">
            <span 
              class="px-2 py-1 text-xs font-medium rounded-full shadow-sm"
              :class="product.inStock ? 'bg-green-500 text-white' : 'bg-red-500 text-white'"
            >
              {{ product.inStock ? '✓ В наличии' : '✗ Нет' }}
            </span>
          </div>
        </div>

        <!-- Информация -->
        <div class="p-4">
          <div class="flex items-start justify-between mb-2">
            <h3 class="font-semibold text-gray-900 line-clamp-2 flex-1">{{ product.name }}</h3>
          </div>
          
          <p class="text-sm text-gray-500 mb-3 line-clamp-2">{{ product.description }}</p>
          
          <div class="flex items-center justify-between mb-3">
            <div>
              <p class="text-2xl font-bold text-gray-900">{{ formatPrice(product.price) }} ₽</p>
              <p class="text-xs text-gray-500">{{ product.categoryId?.name || 'Без категории' }}</p>
            </div>
          </div>

          <!-- Действия -->
          <div class="flex gap-2 pt-3 border-t border-gray-100">
            <router-link 
              :to="`/products/${product._id}`" 
              class="flex-1 btn btn-primary px-3 py-2 text-sm"
            >
              <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Ред.
            </router-link>
            <button 
              @click="deleteProduct(product._id)" 
              class="btn btn-danger px-3 py-2 text-sm"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';

const products = ref<any[]>([]);
const categories = ref<any[]>([]);
const loading = ref(true);
const showCreateModal = ref(false);
const searchQuery = ref('');
const categoryFilter = ref('');
const stockFilter = ref('');
let searchTimeout: ReturnType<typeof setTimeout> | null = null;

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

function getFullImageUrl(url: string): string {
  if (url.startsWith('http')) {
    return url;
  }
  const apiBaseUrl = (import.meta as any).env?.VITE_API_URL || 'http://localhost:4000';
  return `${apiBaseUrl}${url}`;
}

function onImageError(event: Event) {
  const img = event.target as HTMLImageElement;
  img.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500';
}

function debounceSearch() {
  if (searchTimeout) clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    loadProducts();
  }, 300);
}

const filteredProducts = computed(() => {
  let filtered = products.value;
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.description.toLowerCase().includes(query)
    );
  }
  
  if (categoryFilter.value) {
    filtered = filtered.filter(p => p.categoryId?._id === categoryFilter.value);
  }
  
  if (stockFilter.value !== '') {
    filtered = filtered.filter(p => p.inStock === (stockFilter.value === 'true'));
  }
  
  return filtered;
});

const inStockCount = computed(() => products.value.filter(p => p.inStock).length);
const outOfStockCount = computed(() => products.value.filter(p => !p.inStock).length);

async function loadProducts() {
  loading.value = true;
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get('/api/products', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (response.data.success) {
      products.value = response.data.data.items;
    }
  } catch (error) {
    console.error('Error loading products:', error);
  } finally {
    loading.value = false;
  }
}

async function loadCategories() {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get('/api/categories', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (response.data.success) {
      categories.value = response.data.data;
    }
  } catch (error) {
    console.error('Error loading categories:', error);
  }
}

async function deleteProduct(id: string) {
  if (!confirm('Удалить товар?')) return;
  const token = localStorage.getItem('token');
  await axios.delete(`/api/products/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  await loadProducts();
}

onMounted(() => {
  loadProducts();
  loadCategories();
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>