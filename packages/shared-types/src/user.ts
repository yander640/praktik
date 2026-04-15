// User types
export interface IUser {
  _id: string;
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'customer';
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserResponse {
  _id: string;
  email: string;
  name: string;
  role: 'admin' | 'customer';
  avatarUrl?: string;
  phone?: string;
}

export interface IUserCreate {
  email: string;
  password: string;
  name: string;
}

export interface IUserUpdate {
  name?: string;
  email?: string;
  password?: string;
}

export type UserRole = 'admin' | 'customer';