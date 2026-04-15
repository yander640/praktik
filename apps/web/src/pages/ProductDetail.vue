<template>
  <div class="py-8">
    <div class="container-custom">
      <Breadcrumbs />
      <div v-if="loading" class="flex justify-center py-12">
        <Spinner size="lg" />
      </div>
      <div v-else-if="!product" class="text-center py-12">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Товар не найден</h2>
        <router-link to="/products" class="btn btn-primary">Вернуться в каталог</router-link>
      </div>
      <div v-else>
        <!-- Product Info -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div class="space-y-4">
            <!-- Главное изображение -->
            <div class="aspect-square overflow-hidden rounded-xl">
              <img
                :src="currentImage"
                :alt="product.name"
                class="w-full h-full object-cover"
              />
            </div>
            <!-- Миниатюры -->
            <div v-if="product.images && product.images.length > 1" class="grid grid-cols-4 gap-2">
              <button
                v-for="(img, index) in product.images"
                :key="index"
                @click="selectedImageIndex = index"
                class="aspect-square overflow-hidden rounded-lg border-2 transition-colors"
                :class="selectedImageIndex === index ? 'border-primary-600' : 'border-gray-200 hover:border-gray-400'"
              >
                <img
                  :src="getFullImageUrl(img)"
                  :alt="`${product.name} - фото ${index + 1}`"
                  class="w-full h-full object-cover"
                  @error="onImageError"
                />
              </button>
            </div>
          </div>
          <div>
            <h1 class="text-3xl font-bold text-gray-900 mb-4">{{ product.name }}</h1>
            <p class="text-3xl font-bold text-primary-600 mb-6">{{ formatPrice(product.price) }} ₽</p>
            <p class="text-gray-600 mb-6">{{ product.description }}</p>
            
            <!-- Full description if available -->
            <div v-if="product.fullDescription" class="mb-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-2">Описание</h3>
              <p class="text-gray-600">{{ product.fullDescription }}</p>
            </div>
            
            <!-- Product specifications -->
            <div v-if="product.materials || product.dimensions || product.weight" class="mb-6 bg-gray-50 rounded-lg p-4">
              <h3 class="text-lg font-semibold text-gray-900 mb-3">Характеристики</h3>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div v-if="product.materials">
                  <dt class="text-sm font-medium text-gray-500">Материалы</dt>
                  <dd class="text-gray-900">{{ product.materials }}</dd>
                </div>
                <div v-if="product.dimensions">
                  <dt class="text-sm font-medium text-gray-500">Размеры</dt>
                  <dd class="text-gray-900">
                    {{ product.dimensions.width }} × {{ product.dimensions.height }} × {{ product.dimensions.depth }} {{ product.dimensions.unit === 'mm' ? 'мм' : 'см' }}
                  </dd>
                </div>
                <div v-if="product.weight">
                  <dt class="text-sm font-medium text-gray-500">Вес</dt>
                  <dd class="text-gray-900">{{ product.weight }} кг</dd>
                </div>
                <div v-if="product.warranty">
                  <dt class="text-sm font-medium text-gray-500">Гарантия</dt>
                  <dd class="text-gray-900">{{ product.warranty }}</dd>
                </div>
              </dl>
            </div>
            
            <!-- Features list -->
            <div v-if="product.features && product.features.length > 0" class="mb-6">
              <h3 class="text-lg font-semibold text-gray-900 mb-3">Особенности</h3>
              <ul class="list-disc list-inside text-gray-600 space-y-1">
                <li v-for="feature in product.features" :key="feature">{{ feature }}</li>
              </ul>
            </div>
            
            <!-- Care instructions -->
            <div v-if="product.careInstructions" class="mb-6 bg-amber-50 rounded-lg p-4 border border-amber-200">
              <h3 class="text-lg font-semibold text-amber-800 mb-2">Уход</h3>
              <p class="text-amber-700 text-sm">{{ product.careInstructions }}</p>
            </div>
            
            <!-- Quantity selector and add to cart -->
            <div class="flex items-center gap-4 mb-6">
              <button @click="quantity > 1 && quantity--" class="btn btn-secondary px-4 py-2">-</button>
              <span class="text-xl font-semibold w-12 text-center">{{ quantity }}</span>
              <button @click="quantity++" class="btn btn-secondary px-4 py-2">+</button>
            </div>
            <button @click="addToCart" class="btn btn-primary w-full py-3 text-lg" :disabled="!product.inStock">
              {{ product.inStock ? 'Добавить в корзину' : 'Нет в наличии' }}
            </button>
          </div>
        </div>

        <!-- Reviews Section -->
        <div class="border-t pt-12">
          <h2 class="text-2xl font-bold text-gray-900 mb-8">Отзывы</h2>

          <!-- Reviews Summary -->
          <div v-if="reviewsStats" class="bg-gray-50 rounded-xl p-6 mb-8">
            <div class="flex items-center gap-8">
              <div class="text-center">
                <div class="text-4xl font-bold text-primary-600">{{ reviewsStats.averageRating.toFixed(1) }}</div>
                <div class="text-sm text-gray-500">из 5</div>
                <div class="flex justify-center gap-1 my-2">
                  <span v-for="i in 5" :key="i">
                    <svg :class="['w-5 h-5', i <= Math.round(reviewsStats.averageRating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300']" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.63 1.123 6.545z" />
                    </svg>
                  </span>
                </div>
                <div class="text-sm text-gray-500">{{ reviewsStats.totalReviews }} отзывов</div>
              </div>
              <div class="flex-1 space-y-2">
                <div v-for="star in [5, 4, 3, 2, 1]" :key="star" class="flex items-center gap-2">
                  <span class="text-sm text-gray-600 w-3">{{ star }}</span>
                  <div class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      class="h-full bg-yellow-400 rounded-full" 
                      :style="{ width: reviewsStats.totalReviews > 0 ? (reviewsStats.ratingDistribution[star] / reviewsStats.totalReviews * 100) + '%' : '0%' }"
                    ></div>
                  </div>
                  <span class="text-sm text-gray-500 w-8 text-right">{{ reviewsStats.ratingDistribution[star] }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Write Review Button -->
          <div class="mb-8">
            <button 
              v-if="isAuthenticated" 
              @click="showReviewForm = !showReviewForm" 
              class="btn btn-primary"
              :class="{ 'btn-secondary': showReviewForm }"
            >
              <svg v-if="!showReviewForm" class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              {{ showReviewForm ? 'Отмена' : 'Написать отзыв' }}
            </button>
            <p v-else class="text-gray-500 flex items-center gap-2">
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <router-link to="/login" class="text-primary-600 hover:underline font-medium">Войдите</router-link>, чтобы оставить отзыв
            </p>
          </div>

          <!-- Review Form -->
          <div v-if="showReviewForm && isAuthenticated" class="bg-gray-50 rounded-xl p-6 mb-8">
            <h3 class="text-lg font-semibold mb-4">Ваш отзыв</h3>
            <form @submit.prevent="submitReview">
              <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Оценка</label>
                <div class="flex gap-2">
                  <button 
                    v-for="star in [1, 2, 3, 4, 5]" 
                    :key="star"
                    type="button"
                    @click="newReview.rating = star"
                    class="focus:outline-none"
                  >
                    <svg :class="['w-8 h-8', star <= newReview.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300']" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.63 1.123 6.545z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div class="mb-4">
                <label for="comment" class="block text-sm font-medium text-gray-700 mb-2">Комментарий</label>
                <textarea 
                  id="comment" 
                  v-model="newReview.comment" 
                  rows="4" 
                  class="input"
                  placeholder="Расскажите о вашем опыте использования товара..."
                  required
                ></textarea>
              </div>
              <button type="submit" class="btn btn-primary" :disabled="submitting">
                {{ submitting ? 'Отправка...' : 'Отправить отзыв' }}
              </button>
            </form>
          </div>

          <!-- Reviews List -->
          <div class="space-y-6">
            <div v-if="reviews.length === 0" class="text-center py-8 text-gray-500">
              Пока нет отзывов. Будьте первыми!
            </div>
            <div 
              v-for="review in reviews" 
              :key="review._id" 
              class="border-b pb-6 last:border-0"
            >
              <div class="flex items-start justify-between mb-2">
                <div>
                  <div class="font-semibold">{{ review.userName }}</div>
                  <div class="text-sm text-gray-500">{{ formatDate(review.createdAt) }}</div>
                </div>
                <div class="flex gap-1">
                  <span v-for="i in 5" :key="i">
                    <svg :class="['w-4 h-4', i <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300']" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.63 1.123 6.545z" />
                    </svg>
                  </span>
                </div>
              </div>
              <p class="text-gray-700">{{ review.comment }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useProductsStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';
import { useAuthStore } from '@/stores/auth';
import { reviewsApi, type IReview, type IReviewStats } from '@/api/reviews';
import { Spinner } from '@vladimir-mebel/ui';
import Breadcrumbs from '@/components/ui/Breadcrumbs.vue';

const route = useRoute();
const productsStore = useProductsStore();
const cartStore = useCartStore();
const authStore = useAuthStore();

const product = ref<any>(null);
const loading = ref(true);
const quantity = ref(1);
const selectedImageIndex = ref(0);

const currentImage = computed(() => {
  if (!product.value) return '';
  const images = product.value.images;
  if (!images || images.length === 0) {
    return 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600';
  }
  return getFullImageUrl(images[selectedImageIndex.value] || images[0]);
});

function getFullImageUrl(url: string): string {
  if (!url) return 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600';
  if (url.startsWith('http')) return url;
  const apiBaseUrl = (import.meta as any).env?.VITE_API_URL || 'http://localhost:4000';
  return `${apiBaseUrl}${url}`;
}

function onImageError(event: Event) {
  const img = event.target as HTMLImageElement;
  img.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600';
}

// Reviews state
const reviews = ref<IReview[]>([]);
const reviewsStats = ref<IReviewStats | null>(null);
const showReviewForm = ref(false);
const submitting = ref(false);
const newReview = ref({
  rating: 5,
  comment: '',
});

const isAuthenticated = computed(() => authStore.isAuthenticated);

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function addToCart() {
  if (product.value) {
    cartStore.addItem(product.value, quantity.value);
  }
}

async function loadReviews() {
  if (!product.value) return;
  try {
    const response = await reviewsApi.getReviewsByProduct(product.value._id);
    reviews.value = response.items;
    reviewsStats.value = response.stats;
  } catch (error) {
    console.error('Failed to load reviews:', error);
  }
}

async function submitReview() {
  if (!product.value || !newReview.value.comment.trim()) return;
  
  submitting.value = true;
  try {
    await reviewsApi.createReview({
      productId: product.value._id,
      rating: newReview.value.rating,
      comment: newReview.value.comment,
    });
    
    // Reset form
    newReview.value = { rating: 5, comment: '' };
    showReviewForm.value = false;
    
    // Reload reviews
    await loadReviews();
  } catch (error) {
    console.error('Failed to submit review:', error);
    alert('Не удалось отправить отзыв. Попробуйте снова.');
  } finally {
    submitting.value = false;
  }
}

onMounted(async () => {
  const id = route.params.id as string;
  await productsStore.fetchProductById(id);
  product.value = productsStore.currentProduct;
  selectedImageIndex.value = 0;
  loading.value = false;

  // Load reviews after product is loaded
  await loadReviews();
});
</script>