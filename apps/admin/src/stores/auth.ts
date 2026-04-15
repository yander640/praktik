import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { IUserResponse } from '@vladimir-mebel/shared-types';
import axios from 'axios';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<IUserResponse | null>(null);
  const token = ref<string | null>(localStorage.getItem('token'));
  const loading = ref(false);

  const isAuthenticated = computed(() => !!token.value);
  const isAdmin = computed(() => user.value?.role === 'admin');

  const api = axios.create({ baseURL: '/api' });
  api.interceptors.request.use((config) => {
    if (token.value) config.headers.Authorization = `Bearer ${token.value}`;
    return config;
  });

  async function login(email: string, password: string) {
    loading.value = true;
    try {
      const response = await api.post('/auth/login', { email, password });
      if (response.data.success) {
        user.value = response.data.data.user;
        token.value = response.data.data.token;
        localStorage.setItem('token', response.data.data.token);
        return { success: true };
      }
      return { success: false, error: response.data.error };
    } catch (error: any) {
      return { success: false, error: error.message };
    } finally {
      loading.value = false;
    }
  }

  function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('token');
  }

  async function checkAuth() {
    if (!token.value) return;
    try {
      const response = await api.get('/auth/me');
      if (response.data.success) {
        user.value = response.data.data;
      } else {
        logout();
      }
    } catch {
      logout();
    }
  }

  return { user, token, loading, isAuthenticated, isAdmin, login, logout, checkAuth };
});