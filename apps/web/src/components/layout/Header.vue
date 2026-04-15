<template>
  <header class="bg-white shadow-sm sticky top-0 z-50">
    <div class="container-custom">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-2">
          <div class="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <span class="text-xl font-bold text-gray-900">Vladimir Mebel</span>
        </router-link>

        <!-- Navigation -->
        <nav class="hidden md:flex items-center space-x-8">
          <router-link to="/" class="text-gray-700 hover:text-primary-600 transition-colors">
            Главная
          </router-link>
          <router-link to="/products" class="text-gray-700 hover:text-primary-600 transition-colors">
            Каталог
          </router-link>
          <router-link to="/about" class="text-gray-700 hover:text-primary-600 transition-colors">
            О нас
          </router-link>
          <router-link to="/delivery" class="text-gray-700 hover:text-primary-600 transition-colors">
            Доставка
          </router-link>
          <router-link to="/contacts" class="text-gray-700 hover:text-primary-600 transition-colors">
            Контакты
          </router-link>
        </nav>

        <!-- Actions -->
        <div class="flex items-center space-x-4">
          <!-- Cart -->
          <router-link to="/cart" class="relative p-2 text-gray-700 hover:text-primary-600 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span v-if="cartStore.totalItems > 0" class="absolute -top-1 -right-1 w-5 h-5 bg-accent-500 text-white text-xs rounded-full flex items-center justify-center">
              {{ cartStore.totalItems }}
            </span>
          </router-link>

          <!-- User Menu -->
          <template v-if="authStore.isAuthenticated">
            <div class="relative">
              <button @click="toggleUserMenu" class="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span class="hidden sm:block">{{ authStore.user?.name }}</span>
              </button>
              
              <div v-if="showUserMenu" class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                <router-link to="/profile" class="block px-4 py-2 text-gray-700 hover:bg-gray-100" @click="showUserMenu = false">
                  Профиль
                </router-link>
                <button @click="logout" class="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Выйти
                </button>
              </div>
            </div>
          </template>
          <template v-else>
            <router-link to="/login" class="text-gray-700 hover:text-primary-600 transition-colors">
              Войти
            </router-link>
          </template>

          <!-- Mobile Menu -->
          <button @click="toggleMobileMenu" class="md:hidden p-2 text-gray-700">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation -->
      <div v-if="showMobileMenu" class="md:hidden py-4 border-t">
        <nav class="flex flex-col space-y-4">
          <router-link to="/" class="text-gray-700 hover:text-primary-600 transition-colors" @click="showMobileMenu = false">
            Главная
          </router-link>
          <router-link to="/products" class="text-gray-700 hover:text-primary-600 transition-colors" @click="showMobileMenu = false">
            Каталог
          </router-link>
          <router-link to="/about" class="text-gray-700 hover:text-primary-600 transition-colors" @click="showMobileMenu = false">
            О нас
          </router-link>
          <router-link to="/delivery" class="text-gray-700 hover:text-primary-600 transition-colors" @click="showMobileMenu = false">
            Доставка
          </router-link>
          <router-link to="/contacts" class="text-gray-700 hover:text-primary-600 transition-colors" @click="showMobileMenu = false">
            Контакты
          </router-link>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useCartStore } from '@/stores/cart';

const router = useRouter();
const authStore = useAuthStore();
const cartStore = useCartStore();

const showUserMenu = ref(false);
const showMobileMenu = ref(false);

function toggleUserMenu() {
  showUserMenu.value = !showUserMenu.value;
}

function toggleMobileMenu() {
  showMobileMenu.value = !showMobileMenu.value;
}

function logout() {
  authStore.logout();
  showUserMenu.value = false;
  router.push('/');
}
</script>