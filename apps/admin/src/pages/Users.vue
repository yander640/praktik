<template>
  <div>
    <!-- Заголовок -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Пользователи</h1>
      <p class="text-gray-600">Управление пользователями системы</p>
    </div>

    <!-- Статистика -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div class="card p-4 border-l-4 border-secondary-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Всего пользователей</p>
            <p class="text-2xl font-bold text-gray-900">{{ users.length }}</p>
          </div>
          <div class="flex items-center justify-center w-12 h-12 bg-secondary-100 rounded-lg">
            <svg class="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        </div>
      </div>
      <div class="card p-4 border-l-4 border-primary-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Администраторы</p>
            <p class="text-2xl font-bold text-primary-600">{{ adminCount }}</p>
          </div>
          <div class="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg">
            <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>
      </div>
      <div class="card p-4 border-l-4 border-green-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Покупатели</p>
            <p class="text-2xl font-bold text-green-600">{{ customerCount }}</p>
          </div>
          <div class="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg">
            <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Поиск -->
    <div class="card p-4 mb-6">
      <div class="relative">
        <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input 
          v-model="searchQuery"
          type="text"
          placeholder="Поиск по имени или email..."
          class="input pl-10"
        />
      </div>
    </div>

    <!-- Загрузка -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="i in 6" :key="i" class="card p-6 animate-pulse">
        <div class="flex items-center gap-4 mb-4">
          <div class="w-12 h-12 bg-gray-200 rounded-full"></div>
          <div class="flex-1">
            <div class="h-4 bg-gray-200 rounded w-32 mb-2"></div>
            <div class="h-3 bg-gray-200 rounded w-24"></div>
          </div>
        </div>
        <div class="h-8 bg-gray-200 rounded w-20"></div>
      </div>
    </div>

    <!-- Пользователи -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div 
        v-for="user in filteredUsers" 
        :key="user._id"
        class="card p-6 hover:shadow-xl transition-all duration-300"
      >
        <!-- Аватар и имя -->
        <div class="flex items-center gap-4 mb-4">
          <div class="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-full text-white font-bold text-xl">
            {{ user.name.charAt(0).toUpperCase() }}
          </div>
          <div>
            <p class="font-bold text-lg text-gray-900">{{ user.name }}</p>
            <p class="text-sm text-gray-500">{{ user.email }}</p>
          </div>
        </div>

        <!-- Роль -->
        <div class="mb-4 pb-4 border-b border-gray-100">
          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-600">Роль:</span>
            <select 
              v-model="user.role" 
              @change="updateRole(user._id, user.role)" 
              class="input py-1 px-3 text-sm"
            >
              <option value="customer">Покупатель</option>
              <option value="admin">Администратор</option>
            </select>
          </div>
        </div>

        <!-- Дата регистрации -->
        <div class="text-sm text-gray-500 mb-4">
          <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {{ new Date(user.createdAt).toLocaleDateString('ru-RU') }}
        </div>

        <!-- Действия -->
        <button @click="viewUser(user)" class="w-full btn btn-primary text-sm">
          <svg class="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Подробнее
        </button>
      </div>
    </div>

    <!-- Модальное окно -->
    <div v-if="selectedUser" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" @click="selectedUser = null">
      <div class="bg-white rounded-xl shadow-2xl max-w-md w-full" @click.stop>
        <div class="p-6 border-b border-gray-200">
          <div class="flex items-center justify-between">
            <h2 class="text-2xl font-bold text-gray-900">Профиль пользователя</h2>
            <button @click="selectedUser = null" class="p-2 hover:bg-gray-100 rounded-lg">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <div class="p-6 space-y-4">
          <div class="flex items-center gap-4">
            <div class="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-secondary-400 to-secondary-600 rounded-full text-white font-bold text-2xl">
              {{ selectedUser.name.charAt(0).toUpperCase() }}
            </div>
            <div>
              <p class="font-bold text-xl text-gray-900">{{ selectedUser.name }}</p>
              <p class="text-sm text-gray-500">{{ selectedUser.email }}</p>
            </div>
          </div>
          <div class="bg-gray-50 p-4 rounded-lg space-y-2">
            <div class="flex justify-between">
              <span class="text-gray-600">Роль:</span>
              <span class="font-medium">{{ selectedUser.role === 'admin' ? 'Администратор' : 'Покупатель' }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-600">Дата регистрации:</span>
              <span class="font-medium">{{ new Date(selectedUser.createdAt).toLocaleDateString('ru-RU') }}</span>
            </div>
          </div>
        </div>
        <div class="p-6 border-t border-gray-200">
          <button @click="selectedUser = null" class="w-full btn btn-secondary">Закрыть</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';

const users = ref<any[]>([]);
const loading = ref(true);
const searchQuery = ref('');
const selectedUser = ref<any>(null);

const filteredUsers = computed(() => {
  if (!searchQuery.value) return users.value;
  const query = searchQuery.value.toLowerCase();
  return users.value.filter(u => 
    u.name.toLowerCase().includes(query) || 
    u.email.toLowerCase().includes(query)
  );
});

const adminCount = computed(() => users.value.filter(u => u.role === 'admin').length);
const customerCount = computed(() => users.value.filter(u => u.role === 'customer').length);

async function loadUsers() {
  const token = localStorage.getItem('token');
  const response = await axios.get('/api/users', {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (response.data.success) {
    users.value = response.data.data;
  }
  loading.value = false;
}

async function updateRole(id: string, role: string) {
  const token = localStorage.getItem('token');
  await axios.put(`/api/users/${id}/role`, { role }, {
    headers: { Authorization: `Bearer ${token}` }
  });
}

function viewUser(user: any) {
  selectedUser.value = user;
}

onMounted(loadUsers);
</script>