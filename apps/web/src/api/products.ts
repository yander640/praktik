import axios from 'axios';
import type { IApiResponse, IPaginatedResponse, IProduct, ICategory } from '@vladimir-mebel/shared-types';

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

export const productsApi = {
  async getAll(filters?: Record<string, any>): Promise<IApiResponse<IPaginatedResponse<IProduct>>> {
    const response = await api.get('/products', { params: filters });
    return response.data;
  },

  async getById(id: string): Promise<IApiResponse<IProduct>> {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  async getCategories(): Promise<IApiResponse<ICategory[]>> {
    const response = await api.get('/categories');
    return response.data;
  },

  async create(data: Partial<IProduct>): Promise<IApiResponse<IProduct>> {
    const response = await api.post('/products', data);
    return response.data;
  },

  async update(id: string, data: Partial<IProduct>): Promise<IApiResponse<IProduct>> {
    const response = await api.put(`/products/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<IApiResponse<void>> {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};