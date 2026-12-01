export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;
  role?: 'ADMIN' | 'USER';
}
export interface Product {
  id?: number;
  name: string;
  description?: string;
  price: number;
  quantity?: number;
  category: string;
  image?: string;
}
export interface CartItem {
  product: Product;
  qty: number;
}