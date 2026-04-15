<template>
  <div>
    <!-- Заголовок -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Модерация отзывов</h1>
      <p class="text-gray-600">Управление отзывами и рейтингом товаров</p>
    </div>

    <!-- Статистика и фильтры -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="card p-4 border-l-4 border-amber-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Всего отзывов</p>
            <p class="text-2xl font-bold text-gray-900">{{ totalReviews }}</p>
          </div>
          <div class="flex items-center justify-center w-12 h-12 bg-amber-100 rounded-lg">
            <svg class="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </div>
        </div>
      </div>
      
      <div class="card p-4">
        <select v-model="filterStatus" @change="loadReviews" class="input w-full">
          <option value="">Все отзывы</option>
          <option value="true">Одобренные</option>
          <option value="false">На модерации</option>
        </select>
      </div>

      <div class="card p-4 col-span-2">
        <div class="relative">
          <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            v-model="searchQuery"
            @keyup.enter="loadReviews"
            type="text"
            placeholder="Поиск по товару или автору..."
            class="input pl-10"
          />
        </div>
      </div>
    </div>

    <!-- Загрузка -->
    <div v-if="loading" class="space-y-4">
      <div v-for="i in 3" :key="i" class="card p-6 animate-pulse">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 bg-gray-200 rounded-full"></div>
          <div class="flex-1 space-y-2">
            <div class="h-4 bg-gray-200 rounded w-32"></div>
            <div class="h-3 bg-gray-200 rounded w-48"></div>
            <div class="h-16 bg-gray-200 rounded w-full"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Отзывы -->
    <div v-else-if="reviews.length === 0" class="card p-12 text-center">
      <svg class="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
      <p class="text-lg font-medium text-gray-900 mb-2">Отзывов не найдено</p>
      <p class="text-gray-500">Попробуйте изменить параметры поиска</p>
    </div>

    <div v-else class="space-y-4">
      <div 
        v-for="review in reviews" 
        :key="review._id"
        class="card p-6 hover:shadow-lg transition-all duration-300"
        :class="{ 'border-l-4 border-green-500': review.isApproved, 'border-l-4 border-amber-500': !review.isApproved }"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-start gap-4">
            <!-- Аватар -->
            <div class="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full text-white font-bold">
              {{ review.userName.charAt(0).toUpperCase() }}
            </div>
            
            <!-- Информация -->
            <div>
              <div class="flex items-center gap-3 mb-2">
                <p class="font-bold text-gray-900">{{ review.userName }}</p>
                <span
                  class="px-3 py-1 text-xs font-semibold rounded-full"
                  :class="review.isApproved ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'"
                >
                  {{ review.isApproved ? 'Одобрен' : 'На модерации' }}
                </span>
              </div>
              <p class="text-sm text-gray-500 mb-2">{{ formatDate(review.createdAt) }}</p>
              
              <!-- Рейтинг -->
              <div class="flex gap-1 mb-3">
                <svg v-for="i in 5" :key="i" :class="['w-5 h-5', i <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300']" viewBox="0 0 20 20">
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.63 1.123 6.545z" />
                </svg>
              </div>
            </div>
          </div>

          <!-- Действия -->
          <div class="flex gap-2">
            <button
              v-if="!review.isApproved"
              @click="approveReview(review._id)"
              class="btn btn-success px-4 py-2 text-sm"
            >
              <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              Одобрить
            </button>
            <button
              @click="deleteReview(review._id)"
              class="btn btn-danger px-4 py-2 text-sm"
            >
              <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Удалить
            </button>
          </div>
        </div>

        <!-- Товар -->
        <div class="ml-16 p-4 bg-gray-50 rounded-lg">
          <p class="text-sm text-gray-500 mb-1">Товар:</p>
          <p class="font-medium text-gray-900">{{ review.productId?.name || 'Товар удален' }}</p>
        </div>

        <!-- Комментарий -->
        <div class="ml-16 mt-3">
          <p class="text-gray-700">{{ review.comment }}</p>
        </div>
      </div>
    </div>

    <!-- Пагинация -->
    <div v-if="totalPages > 1" class="mt-8 flex justify-center">
      <div class="flex gap-2">
        <button
          @click="currentPage = currentPage - 1; loadReviews()"
          :disabled="currentPage === 1"
          class="btn btn-secondary px-4 py-2"
        >
          Назад
        </button>
        <span class="px-4 py-2 text-gray-700 font-medium">
          Страница {{ currentPage }} из {{ totalPages }}
        </span>
        <button
          @click="currentPage = currentPage + 1; loadReviews()"
          :disabled="currentPage === totalPages"
          class="btn btn-secondary px-4 py-2"
        >
          Вперед
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const reviews = ref([]);
const loading = ref(false);
const currentPage = ref(1);
const totalPages = ref(1);
const totalReviews = ref(0);
const filterStatus = ref('');
const searchQuery = ref('');

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

async function loadReviews() {
  loading.value = true;
  try {
    const params = {
      page: currentPage.value,
      limit: 10,
    };
    if (filterStatus.value !== '') {
      params.isApproved = filterStatus.value === 'true';
    }

    const response = await api.get('/reviews', { params });
    reviews.value = response.data.items;
    totalPages.value = response.data.totalPages;
    totalReviews.value = response.data.total;
  } catch (error) {
    console.error('Failed to load reviews:', error);
  } finally {
    loading.value = false;
  }
}

async function approveReview(id) {
  try {
    await api.put(`/reviews/${id}`, { isApproved: true });
    await loadReviews();
  } catch (error) {
    console.error('Failed to approve review:', error);
  }
}

async function deleteReview(id) {
  if (!confirm('Вы уверены, что хотите удалить этот отзыв?')) return;

  try {
    await api.delete(`/reviews/${id}`);
    await loadReviews();
  } catch (error) {
    console.error('Failed to delete review:', error);
  }
}

onMounted(() => {
  loadReviews();
});
</script>