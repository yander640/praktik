<template>
  <div class="py-8">
    <div class="container-custom">
      <!-- Breadcrumbs -->
      <Breadcrumbs />

      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">Каталог мебели</h1>
        <p class="text-gray-600">Выберите идеальную мебель для вашего дома</p>
      </div>

      <!-- Filters -->
      <div class="flex flex-col md:flex-row gap-6 mb-8">
        <!-- Categories -->
        <div class="flex flex-wrap gap-2">
          <button 
            @click="selectedCategory = ''"
            :class="['px-4 py-2 rounded-lg transition-colors', selectedCategory === '' ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300']"
          >
            Все
          </button>
          <button 
            v-for="category in categories"
            :key="category.slug"
            @click="selectedCategory = category.slug"
            :class="['px-4 py-2 rounded-lg transition-colors', selectedCategory === category.slug ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300']"
          >
            {{ category.name }}
          </button>
        </div>

        <!-- Search -->
        <div class="flex-1">
          <input 
            v-model="searchQuery"
            type="text"
            placeholder="Поиск товаров..."
            class="input"
            @input="debouncedSearch"
          />
        </div>

        <!-- Sort -->
        <select v-model="sortBy" class="input w-auto" @change="loadProducts">
          <option value="">По умолчанию</option>
          <option value="price-asc">Цена: по возрастанию</option>
          <option value="price-desc">Цена: по убыванию</option>
          <option value="name">По названию</option>
        </select>
      </div>

      <!-- Products Grid -->
      <div v-if="productsStore.loading" class="flex justify-center py-12">
        <Spinner size="lg" />
      </div>

      <div v-else-if="productsStore.products.length === 0" class="text-center py-12">
        <p class="text-gray-500 text-lg">Товары не найдены</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <div 
            v-for="product in productsStore.products" 
            :key="product._id"
            class="card group cursor-pointer flex flex-col"
            @click="goToProduct(product._id)"
          >
          <div class="aspect-square overflow-hidden bg-gray-100 relative">
            <img
              v-if="product.images && product.images[0]"
              :src="getFullImageUrl(product.images[0])"
              :alt="product.name"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              @error="onImageError"
            />
            <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
              <svg class="w-16 h-16 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <!-- Badge for in stock -->
            <div v-if="product.inStock" class="absolute top-3 left-3">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                В наличии
              </span>
            </div>
          </div>
          <div class="p-4 flex flex-col flex-grow">
            <h3 class="font-semibold text-gray-900 mb-2 line-clamp-2">{{ product.name }}</h3>
            <p class="text-gray-600 text-sm mb-3 line-clamp-2 flex-grow">{{ product.description }}</p>
            
            <!-- Materials info if available -->
            <div v-if="product.materials" class="mb-3">
              <p class="text-xs text-gray-500">
                <span class="font-medium">Материалы:</span> {{ truncateText(product.materials, 60) }}
              </p>
            </div>
            
            <!-- Dimensions info if available -->
            <div v-if="product.dimensions" class="mb-3">
              <p class="text-xs text-gray-500">
                <span class="font-medium">Размеры:</span> {{ product.dimensions.width }}×{{ product.dimensions.height }}×{{ product.dimensions.depth }} {{ product.dimensions.unit || 'см' }}
              </p>
            </div>
            
            <!-- Features preview -->
            <div v-if="product.features && product.features.length > 0" class="mb-3">
              <div class="flex flex-wrap gap-1">
                <span v-for="feature in product.features.slice(0, 2)" :key="feature" class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
                  {{ feature }}
                </span>
                <span v-if="product.features.length > 2" class="text-xs text-gray-500">+{{ product.features.length - 2 }}</span>
              </div>
            </div>
            
            <div class="flex items-center justify-between mt-auto">
              <p class="text-primary-600 font-bold text-lg">{{ formatPrice(product.price) }} ₽</p>
              <button 
                @click.stop="addToCart(product)"
                class="btn btn-primary px-4 py-2 text-sm"
                :disabled="!product.inStock"
              >
                {{ product.inStock ? 'В корзину' : 'Нет в наличии' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="productsStore.totalPages > 1" class="mt-8 flex justify-center">
        <Pagination 
          :currentPage="productsStore.currentPage"
          :totalPages="productsStore.totalPages"
          @update:currentPage="changePage"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useProductsStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';
import { Pagination, Spinner } from '@vladimir-mebel/ui';
import { useDebounceFn } from '@vueuse/core';
import Breadcrumbs from '@/components/ui/Breadcrumbs.vue';

const route = useRoute();
const router = useRouter();
const productsStore = useProductsStore();
const cartStore = useCartStore();

const categories = [
  { name: 'Диваны', slug: 'divany' },
  { name: 'Кресла', slug: 'kresla' },
  { name: 'Столы', slug: 'stoly' },
  { name: 'Стулья', slug: 'stulya' },
  { name: 'Кровати', slug: 'krovati' },
  { name: 'Шкафы', slug: 'shkafy' },
];

const selectedCategory = ref('');
const searchQuery = ref('');
const sortBy = ref('');

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

function getFullImageUrl(url: string): string {
  if (url.startsWith('http')) {
    return url;
  }
  const apiBaseUrl = (import.meta as any).env?.VITE_API_URL || 'http://localhost:4000';
  return `${apiBaseUrl}${url}`;
}

function onImageError(event: Event) {
  const img = event.target as HTMLImageElement;
  img.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500';
}

async function loadProducts() {
  const filters: Record<string, any> = {
    page: productsStore.currentPage,
    limit: 12,
  };

  if (selectedCategory.value) {
    filters.categoryId = selectedCategory.value;
  }

  if (searchQuery.value) {
    filters.search = searchQuery.value;
  }

  if (sortBy.value) {
    const [field, order] = sortBy.value.split('-');
    filters.sortBy = field;
    filters.sortOrder = order;
  }

  await productsStore.fetchProducts(filters);
}

const debouncedSearch = useDebounceFn(() => {
  productsStore.currentPage = 1;
  loadProducts();
}, 300);

function changePage(page: number) {
  productsStore.currentPage = page;
  loadProducts();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function addToCart(product: any) {
  cartStore.addItem(product);
}

watch(selectedCategory, () => {
  productsStore.currentPage = 1;
  loadProducts();
});

function goToProduct(id: string) {
  router.push(`/products/${id}`);
}

function truncateText(text: string, maxLength: number): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}

onMounted(() => {
  if (route.query.category) {
    selectedCategory.value = route.query.category as string;
  }
  loadProducts();
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>