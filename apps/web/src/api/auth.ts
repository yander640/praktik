import axios from 'axios';
import type { IApiResponse, IAuthResponse, IUserResponse } from '@vladimir-mebel/shared-types';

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

export const authApi = {
  async login(email: string, password: string): Promise<IApiResponse<IAuthResponse>> {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  async register(name: string, email: string, password: string): Promise<IApiResponse<IAuthResponse>> {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  },

  async getMe(): Promise<IApiResponse<IUserResponse>> {
    const response = await api.get('/auth/me');
    return response.data;
  },
};