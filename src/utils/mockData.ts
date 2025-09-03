import { Product, Coupon, PaymentMethod, User } from '../types';

export const mockProducts: Product[] = [
  {
    id: '001',
    name: 'Chicken Burger',
    price: 9.85,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200',
    category: 'Fast Food',
    description: 'Delicious grilled chicken burger with fresh vegetables',
  },
  {
    id: '002',
    name: 'Eggs',
    price: 6.8,
    image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=200',
    category: 'Dairy',
    description: 'Fresh farm eggs, perfect for breakfast',
  },
  {
    id: '003',
    name: 'Sprite',
    price: 2.5,
    image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=200',
    category: 'Beverages',
    description: 'Refreshing lemon-lime soda',
  },
  {
    id: '004',
    name: 'Chocolate',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1549007994-cb92aaebd54b?w=200',
    category: 'Snacks',
    description: 'Rich dark chocolate bar',
  },
  {
    id: '005',
    name: 'Allen Solly Polo Tshirt',
    price: 6.8,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200',
    category: 'Clothing',
    description: 'Premium cotton polo t-shirt',
  },
  {
    id: '006',
    name: 'Pizza Margherita',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=200',
    category: 'Fast Food',
    description: 'Classic Italian pizza with tomato and mozzarella',
  },
];

export const mockCategories = [
  'All',
  'Fast Food',
  'Dairy',
  'Beverages',
  'Snacks',
  'Clothing',
  'Fruits',
  'Noodles',
];

export const mockCoupons: Coupon[] = [
  {
    code: 'FLATDEAL',
    discount: 5,
    description: 'Save $5 on this order!',
    detailedDescription:
      'Use code FLATDEAL & get FLAT $5 Off on orders above $500',
    minOrderAmount: 500,
  },
  {
    code: 'SAVE40',
    discount: 40,
    description: '40% OFF on your order!',
    detailedDescription: 'Get 40% off on all items, maximum discount $50',
    minOrderAmount: 100,
  },
  {
    code: 'WELCOME10',
    discount: 10,
    description: '10% OFF for new customers!',
    detailedDescription: 'New customer discount, valid for first order only',
  },
];

export const mockPaymentMethods: PaymentMethod[] = [
  {
    id: '1',
    name: 'Credit Card',
    icon: 'credit-card',
    isSelected: true,
  },
  {
    id: '2',
    name: 'Tap',
    icon: 'wifi',
    isSelected: false,
  },
  {
    id: '3',
    name: 'Cash',
    icon: 'wallet',
    isSelected: false,
  },
  {
    id: '4',
    name: 'Scan & Pay',
    icon: 'qr-code',
    isSelected: false,
  },
];

export const mockUser: User = {
  id: '1',
  name: 'Samuel',
  email: 'samuel@example.com',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
};
export type { PaymentMethod };
