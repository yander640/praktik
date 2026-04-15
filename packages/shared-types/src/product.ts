import { ICategoryResponse } from './category';

// Product types
export interface IProduct {
  _id: string;
  name: string;
  description: string;
  fullDescription?: string;
  materials?: string;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
    unit?: 'cm' | 'mm';
  };
  weight?: number;
  features?: string[];
  careInstructions?: string;
  warranty?: string;
  price: number;
  categoryId: string;
  images: string[];
  inStock: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IProductResponse {
  _id: string;
  name: string;
  description: string;
  fullDescription?: string;
  materials?: string;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
    unit?: 'cm' | 'mm';
  };
  weight?: number;
  features?: string[];
  careInstructions?: string;
  warranty?: string;
  price: number;
  categoryId: string;
  category?: ICategoryResponse;
  images: string[];
  inStock: boolean;
  createdAt: Date;
}

export interface IProductCreate {
  name: string;
  description: string;
  fullDescription?: string;
  materials?: string;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
    unit?: 'cm' | 'mm';
  };
  weight?: number;
  features?: string[];
  careInstructions?: string;
  warranty?: string;
  price: number;
  categoryId: string;
  images?: string[];
  inStock?: boolean;
}

export interface IProductUpdate {
  name?: string;
  description?: string;
  fullDescription?: string;
  materials?: string;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
    unit?: 'cm' | 'mm';
  };
  weight?: number;
  features?: string[];
  careInstructions?: string;
  warranty?: string;
  price?: number;
  categoryId?: string;
  images?: string[];
  inStock?: boolean;
}

export interface IProductFilter {
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  search?: string;
}

