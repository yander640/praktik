// Auth types
export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IRegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface IAuthResponse {
  user: IUserResponse;
  token: string;
}

export interface IJwtPayload {
  userId: string;
  email: string;
  role: 'admin' | 'customer';
}

import { IUserResponse } from './user';