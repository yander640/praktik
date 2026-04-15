<template>
  <div class="py-8">
    <div class="container-custom max-w-2xl">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Оформление заказа</h1>
      <form @submit.prevent="submitOrder" class="space-y-6">
        <div class="card p-6">
          <h2 class="text-xl font-semibold mb-4">Адрес доставки</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input v-model="form.street" type="text" placeholder="Улица, дом" class="input" required />
            <input v-model="form.city" type="text" placeholder="Город" class="input" required />
            <input v-model="form.zipCode" type="text" placeholder="Индекс" class="input" required />
            <input v-model="form.country" type="text" placeholder="Страна" class="input" required />
          </div>
        </div>
        <div class="card p-6">
          <h2 class="text-xl font-semibold mb-4">Способ оплаты</h2>
          <div class="space-y-4">
            <label class="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors" :class="{ 'border-primary-500 bg-primary-50': form.paymentMethod === 'card' }">
              <input v-model="form.paymentMethod" type="radio" value="card" class="w-4 h-4 text-primary-600" />
              <div class="flex items-center gap-2">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                <span class="font-medium">Банковская карта</span>
              </div>
            </label>
            
            <!-- Card Details Form -->
            <div v-if="form.paymentMethod === 'card'" class="mt-4 p-4 bg-gray-50 rounded-lg space-y-4 animate-fade-in">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium mb-1">Номер карты</label>
                  <input 
                    v-model="cardForm.number" 
                    type="text" 
                    placeholder="1234 5678 9012 3456" 
                    class="input"
                    maxlength="19"
                    @input="formatCardNumber"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-1">Имя владельца</label>
                  <input 
                    v-model="cardForm.name" 
                    type="text" 
                    placeholder="IVAN PETROV" 
                    class="input"
                    style="text-transform: uppercase;"
                  />
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium mb-1">Срок действия</label>
                  <input 
                    v-model="cardForm.expiry" 
                    type="text" 
                    placeholder="MM/YY" 
                    class="input"
                    maxlength="5"
                    @input="formatExpiry"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-1">CVV</label>
                  <input 
                    v-model="cardForm.cvv" 
                    type="password" 
                    placeholder="***" 
                    class="input"
                    maxlength="3"
                  />
                </div>
              </div>
              <div class="flex items-center gap-2 text-sm text-gray-600">
                <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Данные защищены SSL-шифрованием</span>
              </div>
            </div>

            <label class="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors" :class="{ 'border-primary-500 bg-primary-50': form.paymentMethod === 'cash' }">
              <input v-model="form.paymentMethod" type="radio" value="cash" class="w-4 h-4 text-primary-600" />
              <div class="flex items-center gap-2">
                <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span class="font-medium">Наличные при получении</span>
              </div>
            </label>
          </div>
        </div>
        <div class="card p-6">
          <h2 class="text-xl font-semibold mb-4">Ваш заказ</h2>
          <div class="space-y-2">
            <div v-for="item in cartStore.items" :key="item.productId" class="flex justify-between">
              <span>{{ item.name }} x {{ item.quantity }}</span>
              <span>{{ formatPrice(item.price * item.quantity) }} ₽</span>
            </div>
            <div class="border-t pt-2 mt-2 font-bold flex justify-between">
              <span>Итого:</span>
              <span>{{ formatPrice(cartStore.totalAmount) }} ₽</span>
            </div>
          </div>
        </div>
        <button type="submit" class="btn btn-primary w-full py-3 text-lg" :disabled="loading">
          {{ loading ? 'Оформление...' : 'Подтвердить заказ' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '@/stores/cart';
import { ordersApi } from '@/api/orders';
import { useToast } from 'vue-toastification';

const router = useRouter();
const cartStore = useCartStore();
const toast = useToast();
const loading = ref(false);

const form = reactive({
  street: '',
  city: '',
  zipCode: '',
  country: 'Россия',
  paymentMethod: 'card',
});

const cardForm = reactive({
  number: '',
  name: '',
  expiry: '',
  cvv: '',
});

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

function formatCardNumber(event: Event) {
  const input = event.target as HTMLInputElement;
  let value = input.value.replace(/\s/g, '').replace(/\D/g, '');
  let formatted = '';
  for (let i = 0; i < value.length && i < 16; i++) {
    if (i > 0 && i % 4 === 0) {
      formatted += ' ';
    }
    formatted += value[i];
  }
  cardForm.number = formatted;
}

function formatExpiry(event: Event) {
  const input = event.target as HTMLInputElement;
  let value = input.value.replace(/\D/g, '');
  if (value.length >= 2) {
    value = value.substring(0, 2) + '/' + value.substring(2, 4);
  }
  cardForm.expiry = value;
}

async function submitOrder() {
  if (cartStore.items.length === 0) {
    toast.error('Корзина пуста');
    return;
  }
  loading.value = true;
  try {
    await ordersApi.create({
      items: cartStore.items.map(item => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      shippingAddress: {
        street: form.street,
        city: form.city,
        zipCode: form.zipCode,
        country: form.country,
      },
      paymentMethod: form.paymentMethod,
    });
    cartStore.clearCart();
    toast.success('Заказ успешно оформлен!');
    router.push('/');
  } catch (error: any) {
    toast.error(error.message || 'Ошибка оформления заказа');
  } finally {
    loading.value = false;
  }
}
</script>