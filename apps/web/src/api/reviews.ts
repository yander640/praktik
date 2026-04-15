import axios from 'axios';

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

export interface IReview {
  _id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  isApproved: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: { [key: number]: number };
}

export interface IReviewResponse {
  items: IReview[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  stats: IReviewStats;
}

export interface ICreateReview {
  productId: string;
  rating: number;
  comment: string;
}

export const reviewsApi = {
  getReviewsByProduct: async (productId: string, page = 1, limit = 10) => {
    const response = await api.get<IReviewResponse>(`/reviews/product/${productId}`, { params: { page, limit } });
    return response.data;
  },

  createReview: async (data: ICreateReview) => {
    const response = await api.post<IReview>('/reviews', data);
    return response.data;
  },

  updateReview: async (id: string, data: Partial<ICreateReview>) => {
    const response = await api.put<IReview>(`/reviews/${id}`, data);
    return response.data;
  },

  deleteReview: async (id: string) => {
    const response = await api.delete<{ message: string }>(`/reviews/${id}`);
    return response.data;
  },
};