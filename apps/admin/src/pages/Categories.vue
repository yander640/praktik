<template>
  <div>
    <!-- Заголовок -->
    <div class="flex justify-between items-center mb-8">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Категории</h1>
        <p class="text-gray-600">Управление категориями товаров</p>
      </div>
      <button @click="showCreateModal = true" class="btn btn-primary shadow-lg">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Добавить категорию
      </button>
    </div>

    <!-- Статистика -->
    <div class="card p-4 mb-6 border-l-4 border-secondary-500">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-sm text-gray-600">Всего категорий</p>
          <p class="text-2xl font-bold text-gray-900">{{ categories.length }}</p>
        </div>
        <div class="flex items-center justify-center w-12 h-12 bg-secondary-100 rounded-lg">
          <svg class="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Категории -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="category in categories" 
        :key="category._id"
        class="card p-6 hover:shadow-xl transition-all duration-300"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex-1">
            <h3 class="font-bold text-xl text-gray-900 mb-2">{{ category.name }}</h3>
            <p class="text-sm text-gray-500 font-mono">/{{ category.slug }}</p>
          </div>
          <div class="flex items-center justify-center w-10 h-10 bg-secondary-100 rounded-lg">
            <svg class="w-5 h-5 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
        </div>

        <p v-if="category.description" class="text-sm text-gray-600 mb-4 line-clamp-2">{{ category.description }}</p>
        <p v-else class="text-sm text-gray-400 mb-4 italic">Нет описания</p>

        <div class="pt-4 border-t border-gray-100 flex gap-2">
          <button 
            @click="deleteCategory(category._id)"
            class="flex-1 btn btn-danger text-sm"
          >
            <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Удалить
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';

const categories = ref<any[]>([]);
const showCreateModal = ref(false);

async function loadCategories() {
  const token = localStorage.getItem('token');
  const response = await axios.get('/api/categories', {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (response.data.success) {
    categories.value = response.data.data;
  }
}

async function deleteCategory(id: string) {
  if (!confirm('Удалить категорию? Все товары в этой категории будут потеряны.')) return;
  const token = localStorage.getItem('token');
  await axios.delete(`/api/categories/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  await loadCategories();
}

onMounted(loadCategories);
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>