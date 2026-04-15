// API Response types
export interface IApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface IPaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface IPaginationParams {
  page?: number;
  limit?: number;
}

export interface ISortParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}