<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold">{{ isNew ? 'Добавить товар' : 'Редактировать товар' }}</h1>
      <router-link to="/products" class="btn btn-secondary">
        <svg class="w-5 h-5 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Назад к списку
      </router-link>
    </div>

    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      <p class="mt-4 text-gray-600">Загрузка...</p>
    </div>

    <div v-else class="card p-6">
      <form @submit.prevent="saveProduct" class="space-y-8">
        <!-- Basic Info -->
        <section>
          <h2 class="text-xl font-semibold mb-4 text-gray-900">Основная информация</h2>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-1">Название *</label>
              <input v-model="form.name" type="text" class="input" required placeholder="Например: Диван угловой 'Милан'" />
            </div>

            <div>
              <label class="block text-sm font-medium mb-1">Краткое описание *</label>
              <textarea v-model="form.description" class="input" rows="3" required placeholder="Краткое описание для карточки товара"></textarea>
            </div>

            <div>
              <label class="block text-sm font-medium mb-1">Полное описание</label>
              <textarea v-model="form.fullDescription" class="input" rows="4" placeholder="Подробное описание товара для страницы продукта"></textarea>
            </div>
          </div>
        </section>

        <!-- Pricing & Stock -->
        <section>
          <h2 class="text-xl font-semibold mb-4 text-gray-900">Цена и наличие</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="block text-sm font-medium mb-1">Цена (₽) *</label>
              <input v-model.number="form.price" type="number" class="input" min="0" required />
            </div>

            <div>
              <label class="block text-sm font-medium mb-1">Категория *</label>
              <select v-model="form.categoryId" class="input" required>
                <option value="">Выберите категорию</option>
                <option v-for="category in categories" :key="category._id" :value="category._id">
                  {{ category.name }}
                </option>
              </select>
            </div>

            <div class="flex items-end">
              <div class="flex items-center gap-2 h-12">
                <input v-model="form.inStock" type="checkbox" id="inStock" class="w-5 h-5 text-primary-600 rounded" />
                <label for="inStock" class="text-sm font-medium">В наличии</label>
              </div>
            </div>
          </div>
        </section>

        <!-- Materials & Dimensions -->
        <section>
          <h2 class="text-xl font-semibold mb-4 text-gray-900">Характеристики</h2>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-1">Материалы</label>
              <input v-model="form.materials" type="text" class="input" placeholder="Например: Велюр, массив дуба, ППУ" />
            </div>

            <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label class="block text-sm font-medium mb-1">Ширина (см)</label>
                <input v-model.number="dimensions.width" type="number" class="input" min="0" step="0.1" />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Высота (см)</label>
                <input v-model.number="dimensions.height" type="number" class="input" min="0" step="0.1" />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Глубина (см)</label>
                <input v-model.number="dimensions.depth" type="number" class="input" min="0" step="0.1" />
              </div>
              <div>
                <label class="block text-sm font-medium mb-1">Вес (кг)</label>
                <input v-model.number="form.weight" type="number" class="input" min="0" step="0.1" />
              </div>
            </div>
          </div>
        </section>

        <!-- Features -->
        <section>
          <h2 class="text-xl font-semibold mb-4 text-gray-900">Особенности</h2>
          <div>
            <label class="block text-sm font-medium mb-1">Особенности (каждая с новой строки)</label>
            <textarea v-model="featuresInput" class="input" rows="3" placeholder="Раскладной механизм&#10;Еврокнижка&#10;Ящик для белья"></textarea>
          </div>
        </section>

        <!-- Care & Warranty -->
        <section>
          <h2 class="text-xl font-semibold mb-4 text-gray-900">Уход и гарантия</h2>
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-1">Рекомендации по уходу</label>
              <textarea v-model="form.careInstructions" class="input" rows="2" placeholder="Рекомендации по чистке и уходу"></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium mb-1">Гарантия</label>
              <input v-model="form.warranty" type="text" class="input" placeholder="Например: 18 месяцев" />
            </div>
          </div>
        </section>

        <!-- Images -->
        <section>
          <h2 class="text-xl font-semibold mb-4 text-gray-900">Изображения</h2>
          <div>
            <label class="block text-sm font-medium mb-2">Загрузить фото для товара</label>
            
            <!-- Upload Area -->
            <div
              class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition-colors cursor-pointer"
              @click="triggerFileInput()"
              @dragover.prevent
              @drop.prevent="handleDrop"
            >
              <input
                ref="fileInput"
                type="file"
                accept="image/*"
                multiple
                class="hidden"
                @change="handleFileSelect"
              />
              <svg class="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <p class="mt-2 text-sm text-gray-600">
                <span class="font-medium text-primary-600">Нажмите для загрузки</span> или перетащите файлы
              </p>
              <p class="text-xs text-gray-500 mt-1">PNG, JPG, WEBP до 10MB</p>
            </div>

            <!-- Uploading progress -->
            <div v-if="uploading" class="mt-4">
              <div class="flex items-center gap-2">
                <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                <span class="text-sm text-gray-600">Загрузка...</span>
              </div>
            </div>

            <!-- Images Preview -->
            <div v-if="images.length > 0" class="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <div v-for="(img, index) in images" :key="index" class="relative group">
                <div class="aspect-square rounded-lg overflow-hidden bg-gray-100 border">
                  <img 
                    :src="getFullImageUrl(img)" 
                    :alt="`Фото ${index + 1}`"
                    class="w-full h-full object-cover"
                    @error="onImageLoadError"
                  />
                </div>
                <button
                  type="button"
                  @click="removeImage(index)"
                  class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  title="Удалить фото"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div v-if="index === 0" class="absolute bottom-0 left-0 right-0 bg-primary-600 text-white text-xs text-center py-1 rounded-b-lg">
                  Основное
                </div>
              </div>
            </div>

            <p class="text-xs text-gray-500 mt-2">Первое фото будет основным изображением товара</p>
          </div>
        </section>

        <!-- Actions -->
        <div class="flex gap-4 pt-4 border-t">
          <button type="submit" class="btn btn-primary" :disabled="saving">
            <svg v-if="!saving" class="w-5 h-5 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
            </svg>
            {{ saving ? 'Сохранение...' : 'Сохранить' }}
          </button>
          <router-link to="/products" class="btn btn-outline">Отмена</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios';

const route = useRoute();
const router = useRouter();
const fileInput = ref<HTMLInputElement | null>(null);

const loading = ref(true);
const saving = ref(false);
const uploading = ref(false);
const categories = ref<any[]>([]);
const images = ref<string[]>([]);

const isNew = computed(() => route.params.id === 'new');

const form = ref({
  name: '',
  description: '',
  fullDescription: '',
  materials: '',
  price: 0,
  categoryId: '',
  weight: undefined as number | undefined,
  careInstructions: '',
  warranty: '',
  inStock: true,
});

const dimensions = reactive({
  width: undefined as number | undefined,
  height: undefined as number | undefined,
  depth: undefined as number | undefined,
});

const featuresInput = ref('');

function getFullImageUrl(url: string): string {
  // Если URL уже полный (начинается с http), возвращаем как есть
  if (url.startsWith('http')) {
    return url;
  }
  // Если относительный путь, добавляем базовый URL API
  const apiBaseUrl = (import.meta as any).env?.VITE_API_URL || 'http://localhost:4000';
  return `${apiBaseUrl}${url}`;
}

function onImageLoadError(event: Event) {
  const img = event.target as HTMLImageElement;
  img.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500';
}

async function handleFileSelect(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files.length > 0) {
    await uploadFiles(Array.from(input.files));
    // Очищаем input для повторной загрузки того же файла
    input.value = '';
  }
}

function triggerFileInput() {
  if (fileInput.value) {
    fileInput.value.click();
  }
}

function handleDrop(event: DragEvent) {
  if (event.dataTransfer && event.dataTransfer.files.length > 0) {
    uploadFiles(Array.from(event.dataTransfer.files));
  }
}

async function uploadFiles(files: File[]) {
  const productId = route.params.id;
  if (isNew.value || !productId) {
    alert('Сначала сохраните товар, затем загружайте фото');
    return;
  }

  uploading.value = true;

  try {
    const token = localStorage.getItem('token');
    
    for (const file of files) {
      const formData = new FormData();
      formData.append('image', file);

      const response = await axios.post(
        `/api/products/${productId}/upload-image`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          // Важно: не указывайте 'Content-Type' для multipart/form-data,
          // браузер автоматически установит его с правильным boundary
        }
      );

      if (response.data.success) {
        images.value.push(response.data.data.imageUrl);
      }
    }
    alert('Фото успешно загружено!');
  } catch (error: any) {
    console.error('Error uploading images:', error);
    const message = error.response?.data?.error || error.message || 'Неизвестная ошибка';
    alert(`Ошибка загрузки изображений: ${message}`);
  } finally {
    uploading.value = false;
  }
}

function removeImage(index: number) {
  if (confirm('Удалить это фото?')) {
    images.value.splice(index, 1);
  }
}

async function loadCategories() {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get('/api/categories', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (response.data.success) {
      categories.value = response.data.data;
    }
  } catch (error) {
    console.error('Error loading categories:', error);
  }
}

async function loadProduct() {
  if (isNew.value) {
    loading.value = false;
    return;
  }

  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`/api/products/${route.params.id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (response.data.success) {
      const product = response.data.data;
      form.value = {
        name: product.name,
        description: product.description,
        fullDescription: product.fullDescription || '',
        materials: product.materials || '',
        price: product.price,
        categoryId: product.categoryId?._id || product.categoryId,
        weight: product.weight,
        careInstructions: product.careInstructions || '',
        warranty: product.warranty || '',
        inStock: product.inStock,
      };

      if (product.dimensions) {
        dimensions.width = product.dimensions.width;
        dimensions.height = product.dimensions.height;
        dimensions.depth = product.dimensions.depth;
      }

      featuresInput.value = product.features?.join('\n') || '';
      images.value = product.images || [];
    }
  } catch (error) {
    console.error('Error loading product:', error);
  } finally {
    loading.value = false;
  }
}

async function saveProduct() {
  saving.value = true;

  try {
    const token = localStorage.getItem('token');
    const features = featuresInput.value
      .split('\n')
      .map(f => f.trim())
      .filter(f => f.length > 0);

    const data: any = {
      ...form.value,
      images: images.value,
      features,
    };

    if (dimensions.width || dimensions.height || dimensions.depth) {
      data.dimensions = {
        width: dimensions.width,
        height: dimensions.height,
        depth: dimensions.depth,
        unit: 'cm',
      };
    }

    if (isNew.value) {
      await axios.post('/api/products', data, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } else {
      await axios.put(`/api/products/${route.params.id}`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });
    }

    router.push('/products');
  } catch (error) {
    console.error('Error saving product:', error);
    alert('Ошибка сохранения товара');
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  await Promise.all([loadCategories(), loadProduct()]);
});
</script>
