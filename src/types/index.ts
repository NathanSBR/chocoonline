export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  occasion?: string[];
  customizable?: boolean;
  rating?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customMessage?: string;
  packaging?: string;
  extras?: string[];
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  shipping: number;
  status: 'pending' | 'preparing' | 'shipped' | 'delivered';
  date: string;
  trackingNumber: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
  };
}

export type Page = 'home' | 'catalog' | 'product' | 'cart' | 'checkout' | 'confirmation' | 'tracking' | 'admin';
