import axios, { type AxiosRequestConfig } from 'axios';
import { ref } from 'vue';

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function useApi() {
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function request<T>(config: AxiosRequestConfig): Promise<T | null> {
    loading.value = true;
    error.value = null;

    try {
      const response = await api(config);
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.error || err.message || 'An error occurred';
      return null;
    } finally {
      loading.value = false;
    }
  }

  return {
    loading,
    error,
    request,
  };
}