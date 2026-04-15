<template>
  <div class="py-8">
    <div class="container-custom max-w-2xl">
      <!-- Breadcrumbs -->
      <Breadcrumbs />

      <h1 class="text-3xl font-bold text-gray-900 mb-8">Профиль</h1>

      <!-- Аватар -->
      <div class="card p-6 mb-6">
        <div class="flex items-center gap-6">
          <div class="relative">
            <img
              :src="avatarUrl || defaultAvatar"
              alt="Аватар"
              class="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
            />
            <label
              for="avatar-upload"
              class="absolute bottom-0 right-0 bg-primary-600 text-white rounded-full p-1.5 cursor-pointer hover:bg-primary-700 transition-colors"
              :class="{ 'opacity-50 cursor-wait': uploadingAvatar }"
            >
              <svg v-if="!uploadingAvatar" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div v-else class="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
            </label>
            <input
              id="avatar-upload"
              ref="avatarInput"
              type="file"
              accept="image/*"
              class="hidden"
              @change="handleAvatarUpload"
            />
          </div>
          <div>
            <h2 class="text-xl font-semibold text-gray-900">{{ authStore.user?.name }}</h2>
            <p class="text-sm text-gray-500">{{ authStore.user?.email }}</p>
            <p v-if="uploadingAvatar" class="text-sm text-primary-600 mt-1">Загрузка...</p>
          </div>
        </div>
      </div>

      <!-- Редактирование профиля -->
      <div class="card p-6 mb-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Редактировать профиль</h2>
        <form @submit.prevent="updateProfile" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Имя</label>
            <input
              v-model="editForm.name"
              type="text"
              class="input"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Телефон</label>
            <input
              v-model="editForm.phone"
              type="tel"
              class="input"
              placeholder="+7 (999) 123-45-67"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-500 mb-1">Email</label>
            <p class="text-gray-900 font-medium">{{ authStore.user?.email }}</p>
          </div>
          <button
            type="submit"
            class="btn btn-primary"
            :disabled="savingProfile || !hasChanges"
          >
            {{ savingProfile ? 'Сохранение...' : 'Сохранить изменения' }}
          </button>
        </form>
      </div>

      <!-- Информация о профиле -->
      <div class="card p-6">
        <div class="space-y-5">
          <div class="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
            <svg class="w-6 h-6 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <div class="flex-1">
              <label class="block text-sm font-medium text-gray-500 mb-1">Имя</label>
              <p class="text-gray-900 font-medium text-lg">{{ authStore.user?.name }}</p>
            </div>
          </div>
          <div class="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
            <svg class="w-6 h-6 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <div class="flex-1">
              <label class="block text-sm font-medium text-gray-500 mb-1">Email</label>
              <p class="text-gray-900 font-medium">{{ authStore.user?.email }}</p>
            </div>
          </div>
          <div v-if="authStore.user?.phone" class="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
            <svg class="w-6 h-6 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <div class="flex-1">
              <label class="block text-sm font-medium text-gray-500 mb-1">Телефон</label>
              <p class="text-gray-900 font-medium">{{ authStore.user?.phone }}</p>
            </div>
          </div>
          <div class="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
            <svg class="w-6 h-6 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <div class="flex-1">
              <label class="block text-sm font-medium text-gray-500 mb-1">Роль</label>
              <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium" :class="authStore.user?.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'">
                {{ authStore.user?.role === 'admin' ? 'Администратор' : 'Покупатель' }}
              </span>
            </div>
          </div>
        </div>
        <div class="mt-8 flex flex-col sm:flex-row gap-3">
          <router-link to="/orders" class="btn btn-primary flex-1 sm:flex-none justify-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Мои заказы
          </router-link>
          <button @click="logout" class="btn btn-outline flex-1 sm:flex-none justify-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Выйти
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useNotificationStore } from '@/stores/notification';
import Breadcrumbs from '@/components/ui/Breadcrumbs.vue';

const router = useRouter();
const authStore = useAuthStore();
const notificationStore = useNotificationStore();

const avatarInput = ref<HTMLInputElement | null>(null);
const avatarUrl = ref<string>(authStore.user?.avatarUrl || '');
const uploadingAvatar = ref(false);

const editForm = ref({
  name: authStore.user?.name || '',
  phone: authStore.user?.phone || '',
});
const savingProfile = ref(false);

const defaultAvatar = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%239CA3AF"%3E%3Cpath d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/%3E%3C/svg%3E';

const hasChanges = computed(() => {
  return (
    editForm.value.name !== authStore.user?.name ||
    editForm.value.phone !== (authStore.user?.phone || '')
  );
});

function logout() {
  authStore.logout();
  router.push('/');
}

async function handleAvatarUpload(event: Event) {
  const input = event.target as HTMLInputElement;
  if (!input.files || input.files.length === 0) return;

  uploadingAvatar.value = true;
  try {
    const file = input.files[0];
    const formData = new FormData();
    formData.append('avatar', file);

    const token = localStorage.getItem('token');
    const response = await fetch('/api/users/me/avatar', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();
    if (result.success) {
      avatarUrl.value = result.data.avatarUrl;
      // Обновляем данные пользователя в хранилище
      await authStore.checkAuth();
      notificationStore.showNotification('success', 'Аватар успешно загружен!', 'Аватар обновлён');
    } else {
      throw new Error(result.error || 'Ошибка загрузки');
    }
  } catch (error: any) {
    console.error('Error uploading avatar:', error);
    notificationStore.showNotification('error', 'Ошибка загрузки аватара', 'Попробуйте ещё раз');
  } finally {
    uploadingAvatar.value = false;
    if (input) input.value = '';
  }
}

async function updateProfile() {
  if (!hasChanges.value) return;

  savingProfile.value = true;
  try {
    const token = localStorage.getItem('token');
    const response = await fetch('/api/users/me', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: editForm.value.name,
        phone: editForm.value.phone,
      }),
    });

    const result = await response.json();
    if (result.success) {
      await authStore.checkAuth();
      notificationStore.showNotification('success', 'Профиль обновлён!', 'Изменения сохранены');
    } else {
      throw new Error(result.error || 'Ошибка сохранения');
    }
  } catch (error: any) {
    console.error('Error updating profile:', error);
    notificationStore.showNotification('error', 'Ошибка обновления профиля', 'Попробуйте ещё раз');
  } finally {
    savingProfile.value = false;
  }
}

onMounted(() => {
  // Инициализируем форму актуальными данными
  editForm.value = {
    name: authStore.user?.name || '',
    phone: authStore.user?.phone || '',
  };
});
</script>
