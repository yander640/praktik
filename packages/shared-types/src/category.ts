// Category types
export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

export interface ICategoryResponse {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

export interface ICategoryCreate {
  name: string;
  description?: string;
  image?: string;
}

export interface ICategoryUpdate {
  name?: string;
  description?: string;
  image?: string;
}