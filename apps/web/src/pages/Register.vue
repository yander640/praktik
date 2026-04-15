<template>
  <div class="py-16">
    <div class="container-custom max-w-md">
      <div class="card p-8">
        <h1 class="text-2xl font-bold text-center mb-6">Регистрация</h1>
        <form @submit.prevent="register" class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-1">Имя</label>
            <input v-model="name" type="text" class="input" required />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Email</label>
            <input v-model="email" type="email" class="input" required />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Пароль</label>
            <input v-model="password" type="password" class="input" minlength="6" required />
          </div>
          <button type="submit" class="btn btn-primary w-full py-3" :disabled="loading">
            {{ loading ? 'Регистрация...' : 'Зарегистрироваться' }}
          </button>
        </form>
        <p class="text-center mt-4 text-gray-600">
          Есть аккаунт? <router-link to="/login" class="text-primary-600 hover:underline">Войти</router-link>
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

const name = ref('');
const email = ref('');
const password = ref('');
const loading = ref(false);

async function register() {
  loading.value = true;
  const result = await authStore.register(name.value, email.value, password.value);
  if (result.success) {
    toast.success('Регистрация успешна!');
    router.push('/');
  } else {
    toast.error(result.error || 'Ошибка регистрации');
  }
  loading.value = false;
}
</script>