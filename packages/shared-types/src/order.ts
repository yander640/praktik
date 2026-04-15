// Order types
export interface IOrder {
  _id: string;
  userId: string;
  items: IOrderItem[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: IAddress;
  paymentMethod: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IOrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface IAddress {
  street: string;
  city: string;
  zipCode: string;
  country: string;
}

export interface IOrderResponse {
  _id: string;
  userId: string;
  items: IOrderItem[];
  totalAmount: number;
  status: OrderStatus;
  shippingAddress: IAddress;
  paymentMethod: string;
  createdAt: Date;
}

export interface IOrderCreate {
  items: IOrderItem[];
  shippingAddress: IAddress;
  paymentMethod: string;
}

export interface IOrderStatusUpdate {
  status: OrderStatus;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';