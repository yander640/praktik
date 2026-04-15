import axios from 'axios';
import type { IApiResponse, IOrder, IOrderCreate } from '@vladimir-mebel/shared-types';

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

export const ordersApi = {
  async getAll(): Promise<IApiResponse<IOrder[]>> {
    const response = await api.get('/orders');
    return response.data;
  },

  async getById(id: string): Promise<IApiResponse<IOrder>> {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  async create(data: IOrderCreate): Promise<IApiResponse<IOrder>> {
    const response = await api.post('/orders', data);
    return response.data;
  },
};