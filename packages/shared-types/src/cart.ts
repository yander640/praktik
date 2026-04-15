// Cart types
export interface ICartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface ICart {
  items: ICartItem[];
  totalAmount: number;
}

export interface ICartAddItem {
  productId: string;
  quantity: number;
}

export interface ICartUpdateItem {
  productId: string;
  quantity: number;
}