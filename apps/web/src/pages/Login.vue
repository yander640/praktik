<template>
  <div class="py-16">
    <div class="container-custom max-w-md">
      <div class="card p-8">
        <h1 class="text-2xl font-bold text-center mb-6">Вход в аккаунт</h1>
        <form @submit.prevent="login" class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-1">Email</label>
            <input v-model="email" type="email" class="input" required />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Пароль</label>
            <input v-model="password" type="password" class="input" required />
          </div>
          <button type="submit" class="btn btn-primary w-full py-3" :disabled="loading">
            {{ loading ? 'Вход...' : 'Войти' }}
          </button>
        </form>
        <p class="text-center mt-4 text-gray-600">
          Нет аккаунта? <router-link to="/register" class="text-primary-600 hover:underline">Зарегистрироваться</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useToast } from 'vue-toastification';

const router = useRouter();
const authStore = useAuthStore();
const toast = useToast();

const email = ref('');
const password = ref('');
const loading = ref(false);

async function login() {
  loading.value = true;
  const result = await authStore.login(email.value, password.value);
  if (result.success) {
    toast.success('Добро пожаловать!');
    router.push('/');
  } else {
    toast.error(result.error || 'Ошибка входа');
  }
  loading.value = false;
}
</script>