export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOptions?: {
    size?: string;
    color?: string;
  };
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  taxes: number;
  createdAt: string;
  status: 'pending' | 'confirmed' | 'delivered';
}

export interface Coupon {
  code: string;
  discount: number;
  description: string;
  detailedDescription: string;
  minOrderAmount?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  icon: string;
  isSelected: boolean;
}

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  ProductDetail: { product: Product };
  Cart: undefined;
  OrderSummary: undefined;
  ApplyCoupon: undefined;
  QuickPay: { order: Order };
  Scanner: undefined;
  AddToCart: { scannedProduct: Product };
};
