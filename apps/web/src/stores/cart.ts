import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { ICartItem } from '@vladimir-mebel/shared-types';
import { useNotificationStore } from './notification';

export const useCartStore = defineStore('cart', () => {
  const items = ref<ICartItem[]>(JSON.parse(localStorage.getItem('cart') || '[]'));
  const notificationStore = useNotificationStore();

  const totalItems = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0));
  const totalAmount = computed(() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0));

  function saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(items.value));
  }

  function addItem(product: { _id: string; name: string; price: number; images: string[] }, quantity: number = 1) {
    const existingItem = items.value.find(item => item.productId === product._id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
      notificationStore.showSuccess(
        'Товар в корзине',
        `Количество "${product.name}" увеличено`
      );
    } else {
      items.value.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.images[0] || '',
      });
      notificationStore.showSuccess(
        'Товар добавлен',
        `"${product.name}" добавлен в корзину`
      );
    }
    
    saveToLocalStorage();
  }

  function removeItem(productId: string) {
    const index = items.value.findIndex(item => item.productId === productId);
    if (index > -1) {
      items.value.splice(index, 1);
      saveToLocalStorage();
    }
  }

  function updateQuantity(productId: string, quantity: number) {
    const item = items.value.find(item => item.productId === productId);
    if (item) {
      if (quantity <= 0) {
        removeItem(productId);
      } else {
        item.quantity = quantity;
        saveToLocalStorage();
      }
    }
  }

  function clearCart() {
    items.value = [];
    localStorage.removeItem('cart');
  }

  return {
    items,
    totalItems,
    totalAmount,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };
});