<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 class="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
              Мебель для вашего <span class="text-accent-400">идеального</span> дома
            </h1>
            <p class="text-xl text-primary-100 mb-8 animate-slide-up">
              Откройте для себя коллекцию качественной мебели от ведущих производителей. Создайте интерьер своей мечты вместе с нами.
            </p>
            <div class="flex flex-wrap gap-4">
              <router-link to="/products" class="btn btn-accent px-8 py-3 text-lg">
                Смотреть каталог
              </router-link>
              <router-link to="/about" class="btn btn-outline border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 text-lg">
                О компании
              </router-link>
            </div>
          </div>
          <div class="hidden lg:block">
            <div class="animate-float">
              <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600" alt="Мебель" class="rounded-2xl shadow-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <h2 class="text-3xl font-bold text-center mb-12">Популярные категории</h2>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <router-link 
            v-for="category in categories" 
            :key="category.slug"
            :to="`/products?category=${category.slug}`"
            class="card p-6 text-center hover:shadow-lg transition-all duration-300 group"
          >
            <div class="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-200 transition-colors">
              <span class="text-2xl">{{ category.icon }}</span>
            </div>
            <h3 class="font-semibold text-gray-900">{{ category.name }}</h3>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="py-16">
      <div class="container-custom">
        <h2 class="text-3xl font-bold text-center mb-12">Хиты продаж</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="product in featuredProducts" 
            :key="product._id"
            class="card group cursor-pointer"
            @click="goToProduct(product._id)"
          >
            <div class="aspect-square overflow-hidden">
              <img 
                :src="product.images[0]" 
                :alt="product.name"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div class="p-4">
              <h3 class="font-semibold text-gray-900 mb-2">{{ product.name }}</h3>
              <p class="text-primary-600 font-bold text-lg">{{ formatPrice(product.price) }} ₽</p>
            </div>
          </div>
        </div>
        <div class="text-center mt-12">
          <router-link to="/products" class="btn btn-primary px-8 py-3">
            Все товары
          </router-link>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-accent-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">Гарантия качества</h3>
            <p class="text-gray-600">Мы работаем только с проверенными производителями и предоставляем гарантию на всю мебель.</p>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-accent-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">Быстрая доставка</h3>
            <p class="text-gray-600">Доставляем мебель по Москве и области в кратчайшие сроки. Возможен самовывоз.</p>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 mx-auto mb-4 bg-accent-100 rounded-full flex items-center justify-center">
              <svg class="w-8 h-8 text-accent-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">Удобная оплата</h3>
            <p class="text-gray-600">Принимаем наличные, банковские карты и безналичный расчёт для юридических лиц.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Promotional Banners -->
    <section class="py-16">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-600 to-primary-800 text-white p-8 md:p-12">
            <div class="relative z-10">
              <span class="inline-block px-4 py-1 bg-accent-500 rounded-full text-sm font-semibold mb-4">АКЦИЯ</span>
              <h2 class="text-3xl md:text-4xl font-bold mb-4">Скидка 20% на диваны</h2>
              <p class="text-primary-100 mb-6">Только до конца месяца на все диваны из новой коллекции</p>
              <router-link to="/products?category=divany" class="btn btn-accent inline-block">
                Смотреть каталог
              </router-link>
            </div>
            <div class="absolute right-0 bottom-0 w-48 h-48 opacity-20">
              <svg viewBox="0 0 200 200" fill="currentColor">
                <path d="M36.1 -31.9C43.9 -24.5 49.4 -14.1 54.6 -2.9C59.8 8.3 64.7 20.3 62.3 30.5C59.9 40.7 50.2 49.1 39.6 55.1C29 61.1 17.5 64.7 5.8 66.8C-5.9 68.9 -17.8 69.5 -29.3 66.1C-40.8 62.7 -51.9 55.3 -59.3 45.3C-66.7 35.3 -70.4 22.7 -69.3 10.4C-68.2 -1.9 -62.3 -13.9 -53.9 -23.1C-45.5 -32.3 -34.6 -38.7 -23.1 -42.3C-11.6 -45.9 0.5 -46.7 11.1 -44.3C21.7 -41.9 30.8 -36.3 36.1 -31.9Z" transform="translate(100 100) scale(1.2)" />
              </svg>
            </div>
          </div>
          <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-accent-500 to-accent-700 text-white p-8 md:p-12">
            <div class="relative z-10">
              <span class="inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-semibold mb-4">НОВИНКА</span>
              <h2 class="text-3xl md:text-4xl font-bold mb-4">Бесплатная доставка</h2>
              <p class="text-accent-100 mb-6">При заказе от 50 000 рублей доставка по Москве бесплатно</p>
              <router-link to="/products" class="btn btn-white inline-block">
                Выбрать мебель
              </router-link>
            </div>
            <div class="absolute right-0 bottom-0 w-48 h-48 opacity-20">
              <svg viewBox="0 0 200 200" fill="currentColor">
                <rect x="40" y="60" width="120" height="80" rx="8" />
                <path d="M60 60 L60 40 A20 20 0 0 1 140 40 L140 60" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- New Arrivals -->
    <section class="py-16 bg-gray-50">
      <div class="container-custom">
        <h2 class="text-3xl font-bold text-center mb-4">Новинки</h2>
        <p class="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Свежие поступления мебели из последних коллекций. Успейте приобрести эксклюзивные модели по специальным ценам.
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="product in newProducts" 
            :key="product._id"
            class="card group cursor-pointer"
            @click="goToProduct(product._id)"
          >
            <div class="relative aspect-square overflow-hidden">
              <img 
                :src="product.images[0]" 
                :alt="product.name"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span class="absolute top-3 left-3 px-3 py-1 bg-accent-500 text-white text-xs font-semibold rounded-full">
                NEW
              </span>
            </div>
            <div class="p-4">
              <h3 class="font-semibold text-gray-900 mb-2">{{ product.name }}</h3>
              <p class="text-primary-600 font-bold text-lg">{{ formatPrice(product.price) }} ₽</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="py-16 bg-primary-900 text-white">
      <div class="container-custom">
        <div class="max-w-2xl mx-auto text-center">
          <h2 class="text-3xl font-bold mb-4">Подпишитесь на рассылку</h2>
          <p class="text-primary-200 mb-8">
            Узнавайте первыми о новых поступлениях, акциях и специальных предложениях
          </p>
          <form @submit.prevent="subscribe" class="flex flex-col sm:flex-row gap-4">
            <input 
              v-model="newsletterEmail"
              type="email" 
              placeholder="Введите ваш email"
              class="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent-500"
              required
            />
            <button 
              type="submit" 
              class="btn btn-accent px-8 py-3 whitespace-nowrap"
              :disabled="subscribing"
            >
              {{ subscribing ? 'Подписка...' : 'Подписаться' }}
            </button>
          </form>
          <p class="text-primary-300 text-sm mt-4">
            Нажимаю кнопку, вы соглашаетесь с политикой конфиденциальности
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useProductsStore } from '@/stores/products';

const router = useRouter();
const productsStore = useProductsStore();

const newsletterEmail = ref('');
const subscribing = ref(false);

const categories = [
  { name: 'Диваны', slug: 'divany', icon: '🛋️' },
  { name: 'Кресла', slug: 'kresla', icon: '💺' },
  { name: 'Столы', slug: 'stoly', icon: '🪑' },
  { name: 'Стулья', slug: 'stulya', icon: '🪑' },
  { name: 'Кровати', slug: 'krovati', icon: '🛏️' },
  { name: 'Шкафы', slug: 'shkafy', icon: '🚪' },
];

const featuredProducts = ref<any[]>([
  {
    _id: '1',
    name: 'Диван "Комфорт"',
    price: 45990,
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500'],
  },
  {
    _id: '2',
    name: 'Кресло "Релакс"',
    price: 18990,
    images: ['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500'],
  },
  {
    _id: '3',
    name: 'Обеденный стол "Семейный"',
    price: 32990,
    images: ['https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=500'],
  },
  {
    _id: '4',
    name: 'Кровать "Сон"',
    price: 42990,
    images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500'],
  },
]);

const newProducts = ref<any[]>([
  {
    _id: '5',
    name: 'Диван "Модерн"',
    price: 52990,
    images: ['https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500'],
  },
  {
    _id: '6',
    name: 'Кресло "Сканди"',
    price: 21990,
    images: ['https://images.unsplash.com/photo-1567538096630-e08458d94c63?w=500'],
  },
  {
    _id: '7',
    name: 'Стул "Лофт"',
    price: 8990,
    images: ['https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500'],
  },
  {
    _id: '8',
    name: 'Тумба ТВ "Минимал"',
    price: 15990,
    images: ['https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=500'],
  },
]);

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

function goToProduct(id: string) {
  router.push(`/products/${id}`);
}

function subscribe() {
  if (!newsletterEmail.value) return;
  
  subscribing.value = true;
  
  // Имитация отправки
  setTimeout(() => {
    subscribing.value = false;
    alert(`Спасибо за подписку! Письмо с подтверждением отправлено на ${newsletterEmail.value}`);
    newsletterEmail.value = '';
  }, 1000);
}

onMounted(async () => {
  // Fetch featured products from API
  try {
    await productsStore.fetchProducts({ limit: 4 });
    if (productsStore.products.length > 0) {
      featuredProducts.value = productsStore.products;
    }
  } catch (error) {
    console.error('Error fetching featured products:', error);
  }
});
</script>

<style scoped>
/* Enhanced Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
}

.animate-fade-in-left {
  animation: fadeInLeft 0.6s ease-out forwards;
}

.animate-fade-in-right {
  animation: fadeInRight 0.6s ease-out forwards;
}

.animate-scale-in {
  animation: scaleIn 0.5s ease-out forwards;
}

.animate-delay-100 {
  animation-delay: 0.1s;
}

.animate-delay-200 {
  animation-delay: 0.2s;
}

.animate-delay-300 {
  animation-delay: 0.3s;
}

.animate-delay-400 {
  animation-delay: 0.4s;
}

/* Hover Effects */
.hover-lift {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.hover-glow {
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.hover-glow:hover {
  box-shadow: 0 0 30px rgba(26, 54, 93, 0.3);
  transform: scale(1.02);
}

/* Skeleton Loading */
.skeleton {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

.skeleton-text {
  height: 1em;
  margin-bottom: 0.5em;
  border-radius: 4px;
}

.skeleton-title {
  height: 1.5em;
  margin-bottom: 1em;
  border-radius: 4px;
}

.skeleton-image {
  aspect-ratio: 1;
  border-radius: 8px;
}

/* Button Animations */
.btn-animated {
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.btn-animated::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.btn-animated:hover::before {
  left: 100%;
}

/* Card Hover Effects */
.card-hover {
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.card-hover:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

/* Image Hover Zoom */
.img-zoom {
  transition: transform 0.5s ease;
}

.img-zoom:hover {
  transform: scale(1.1);
}

/* Gradient Animations */
.gradient-animate {
  background-size: 200% 200%;
  animation: gradientShift 5s ease infinite;
}

@keyframes gradientShift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

/* Stagger Animation */
.stagger-item {
  opacity: 0;
  animation: fadeInUp 0.5s ease-out forwards;
}

.stagger-item:nth-child(1) { animation-delay: 0.1s; }
.stagger-item:nth-child(2) { animation-delay: 0.2s; }
.stagger-item:nth-child(3) { animation-delay: 0.3s; }
.stagger-item:nth-child(4) { animation-delay: 0.4s; }
.stagger-item:nth-child(5) { animation-delay: 0.5s; }
.stagger-item:nth-child(6) { animation-delay: 0.6s; }

/* Icon Animations */
.icon-bounce {
  transition: transform 0.3s ease;
}

.icon-bounce:hover {
  animation: bounce 0.5s ease;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Ripple Effect */
.ripple {
  position: relative;
  overflow: hidden;
}

.ripple::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  pointer-events: none;
  background-image: radial-gradient(circle, #fff 10%, transparent 10.01%);
  background-repeat: no-repeat;
  background-position: 50%;
  transform: scale(10, 10);
  opacity: 0;
  transition: transform 0.5s, opacity 1s;
}

.ripple:active::after {
  transform: scale(0, 0);
  opacity: 0.3;
  transition: 0s;
}
</style>