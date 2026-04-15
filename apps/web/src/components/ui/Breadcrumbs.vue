<template>
  <nav class="flex items-center text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
    <ol class="flex items-center space-x-2">
      <!-- Home link -->
      <li>
        <router-link 
          to="/" 
          class="hover:text-primary-600 transition-colors"
          :class="{ 'text-primary-600 font-medium': crumbs.length === 0 }"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </router-link>
      </li>

      <!-- Separator and crumbs -->
      <template v-for="(crumb, index) in crumbs" :key="index">
        <li class="flex items-center">
          <svg class="w-4 h-4 mx-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
          </svg>
          <router-link
            v-if="index < crumbs.length - 1"
            :to="crumb.path"
            class="hover:text-primary-600 transition-colors"
          >
            {{ crumb.name }}
          </router-link>
          <span
            v-else
            class="text-primary-600 font-medium"
          >
            {{ crumb.name }}
          </span>
        </li>
      </template>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useProductsStore } from '@/stores/products';

interface Crumb {
  name: string;
  path: string;
}

const route = useRoute();
const productsStore = useProductsStore();

const crumbs = computed((): Crumb[] => {
  const paths = route.path.split('/').filter(Boolean);
  const breadcrumbs: Crumb[] = [];
  
  let currentPath = '';
  
  for (let i = 0; i < paths.length; i++) {
    const path = paths[i];
    currentPath += `/${path}`;
    
    // Get name from route meta or format the path
    const matchedRoute = route.matched.find(r => r.path === currentPath || r.path === currentPath + '/*');
    const metaBreadcrumb = matchedRoute?.meta?.breadcrumb;
    
    let name: string;
    if (typeof metaBreadcrumb === 'string') {
      name = metaBreadcrumb;
    } else if (path.match(/^[0-9a-fA-F]{24}$/) || path.match(/^[0-9a-fA-F-]{36}$/)) {
      // This looks like an ID (MongoDB ObjectId or UUID)
      // Try to get product name from the store first, then query params
      const productName = productsStore.currentProduct?.name || (route.query.name as string);
      name = productName || 'Товар';
    } else {
      name = formatName(path);
    }
    
    breadcrumbs.push({
      name,
      path: currentPath,
    });
  }
  
  return breadcrumbs;
});

function formatName(str: string): string {
  // Convert kebab-case or camelCase to Title Case
  return str
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
</script>
