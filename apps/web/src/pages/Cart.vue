<template>
  <div class="py-8">
    <div class="container-custom">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Корзина</h1>
      <div v-if="cartStore.items.length === 0" class="text-center py-12">
        <svg class="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <p class="text-gray-500 text-lg mb-4">Корзина пуста</p>
        <router-link to="/products" class="btn btn-primary">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          Перейти в каталог
        </router-link>
      </div>
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Cart Items -->
        <div class="lg:col-span-2 space-y-4">
          <div v-for="item in cartStore.items" :key="item.productId" class="card p-4 flex gap-4 items-center">
            <img :src="item.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200'" :alt="item.name" class="w-24 h-24 object-cover rounded-lg flex-shrink-0" />
            <div class="flex-1 min-w-0">
              <h3 class="font-semibold text-gray-900 truncate">{{ item.name }}</h3>
              <p class="text-primary-600 font-bold">{{ formatPrice(item.price) }} ₽</p>
              <div class="flex items-center gap-3 mt-2">
                <div class="flex items-center gap-1">
                  <button @click="updateQuantity(item.productId, item.quantity - 1)" class="btn btn-secondary px-3 py-1 text-sm" :disabled="item.quantity <= 1">-</button>
                  <span class="w-10 text-center font-medium">{{ item.quantity }}</span>
                  <button @click="updateQuantity(item.productId, item.quantity + 1)" class="btn btn-secondary px-3 py-1 text-sm">+</button>
                </div>
                <button @click="removeItem(item.productId)" class="text-red-500 hover:text-red-700 hover:underline text-sm font-medium flex items-center gap-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Удалить
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="card p-6 h-fit sticky top-8">
          <h2 class="text-xl font-bold mb-4 flex items-center gap-2">
            <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h1m6 0h1m-9 4h1m6 0h1M5 7h14M5 7a2 2 0 012-2h10a2 2 0 012 2M5 7v12a2 2 0 002 2h10a2 2 0 002-2V7M9 11h6" />
            </svg>
            Итого
          </h2>
          <div class="space-y-3 mb-6">
            <div class="flex justify-between text-gray-600">
              <span>Товары</span>
              <span>{{ cartStore.totalItems }} шт.</span>
            </div>
            <div class="border-t pt-3">
              <div class="flex justify-between text-xl font-bold">
                <span>Сумма</span>
                <span class="text-primary-600">{{ formatPrice(cartStore.totalAmount) }} ₽</span>
              </div>
            </div>
          </div>
          <router-link to="/checkout" class="btn btn-primary w-full py-3 text-lg justify-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            Оформить заказ
          </router-link>
          <router-link to="/products" class="btn btn-outline w-full mt-3 justify-center">
            Продолжить покупки
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/cart';

const cartStore = useCartStore();

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

function updateQuantity(productId: string, quantity: number) {
  if (quantity < 1) return;
  cartStore.updateQuantity(productId, quantity);
}

function removeItem(productId: string) {
  cartStore.removeItem(productId);
}
</script>