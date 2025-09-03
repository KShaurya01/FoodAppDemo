import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  total: number;
  taxes: number;
}

type CartAction =
  | {
      type: 'ADD_ITEM';
      payload: {
        product: Product;
        quantity: number;
        options?: { size?: string; color?: string };
      };
    }
  | { type: 'REMOVE_ITEM'; payload: { productId: string } }
  | {
      type: 'UPDATE_QUANTITY';
      payload: { productId: string; quantity: number };
    }
  | { type: 'CLEAR_CART' }
  | { type: 'APPLY_COUPON'; payload: { discount: number } };

const initialState: CartState = {
  items: [],
  total: 0,
  taxes: 0,
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity, options } = action.payload;
      const existingItemIndex = state.items.findIndex(
        item =>
          item.product.id === product.id &&
          JSON.stringify(item.selectedOptions) === JSON.stringify(options),
      );

      if (existingItemIndex > -1) {
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex].quantity += quantity;
        const newTotal = updatedItems.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0,
        );
        return {
          ...state,
          items: updatedItems,
          total: newTotal,
          taxes: newTotal * 0.1,
        };
      } else {
        const newItem: CartItem = {
          product,
          quantity,
          selectedOptions: options,
        };
        const newItems = [...state.items, newItem];
        const newTotal = newItems.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0,
        );
        return {
          ...state,
          items: newItems,
          total: newTotal,
          taxes: newTotal * 0.1,
        };
      }
    }

    case 'REMOVE_ITEM': {
      const { productId } = action.payload;
      const newItems = state.items.filter(
        item => item.product.id !== productId,
      );
      const newTotal = newItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      );
      return {
        ...state,
        items: newItems,
        total: newTotal,
        taxes: newTotal * 0.1,
      };
    }

    case 'UPDATE_QUANTITY': {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        return cartReducer(state, {
          type: 'REMOVE_ITEM',
          payload: { productId },
        });
      }

      const updatedItems = state.items.map(item =>
        item.product.id === productId ? { ...item, quantity } : item,
      );
      const newTotal = updatedItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      );
      return {
        ...state,
        items: updatedItems,
        total: newTotal,
        taxes: newTotal * 0.1,
      };
    }

    case 'CLEAR_CART':
      return initialState;

    case 'APPLY_COUPON': {
      const { discount } = action.payload;
      const discountedTotal = Math.max(0, state.total - discount);
      return {
        ...state,
        total: discountedTotal,
        taxes: discountedTotal * 0.1,
      };
    }

    default:
      return state;
  }
};

interface CartContextType {
  state: CartState;
  addItem: (
    product: Product,
    quantity: number,
    options?: { size?: string; color?: string },
  ) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (discount: number) => void;
  getCartItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (
    product: Product,
    quantity: number,
    options?: { size?: string; color?: string },
  ) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, quantity, options } });
  };

  const removeItem = (productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { productId } });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const applyCoupon = (discount: number) => {
    dispatch({ type: 'APPLY_COUPON', payload: { discount } });
  };

  const getCartItemCount = () => {
    return state.items.reduce((count, item) => count + item.quantity, 0);
  };

  const value: CartContextType = {
    state,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    applyCoupon,
    getCartItemCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
