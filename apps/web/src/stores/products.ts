import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { IProduct, ICategory } from '@vladimir-mebel/shared-types';
import { productsApi } from '@/api/products';

export const useProductsStore = defineStore('products', () => {
  const products = ref<IProduct[]>([]);
  const categories = ref<ICategory[]>([]);
  const currentProduct = ref<IProduct | null>(null);
  const loading = ref(false);
  const totalPages = ref(1);
  const currentPage = ref(1);

  async function fetchProducts(filters?: Record<string, any>) {
    loading.value = true;
    try {
      const response = await productsApi.getAll(filters);
      if (response.success && response.data) {
        products.value = response.data.items;
        totalPages.value = response.data.totalPages;
        currentPage.value = response.data.page;
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      loading.value = false;
    }
  }

  async function fetchProductById(id: string) {
    loading.value = true;
    try {
      const response = await productsApi.getById(id);
      if (response.success && response.data) {
        currentProduct.value = response.data;
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      loading.value = false;
    }
  }

  async function fetchCategories() {
    try {
      const response = await productsApi.getCategories();
      if (response.success && response.data) {
        categories.value = response.data;
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  }

  return {
    products,
    categories,
    currentProduct,
    loading,
    totalPages,
    currentPage,
    fetchProducts,
    fetchProductById,
    fetchCategories,
  };
});