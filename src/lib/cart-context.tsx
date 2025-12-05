'use client';

import { createContext, useContext, ReactNode, useState, useEffect } from 'react';
import { Product } from '@/data/products';
import { toast } from '@/hooks/use-toast';

type CartItem = Product & {
  quantity: number;
  totalPrice: number;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setItems(JSON.parse(savedCart));
    }
    setIsMounted(true);
  }, []);

  // Save cart to localStorage when it changes
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('cart', JSON.stringify(items));
    }
  }, [items, isMounted]);

  const addToCart = (product: Product, quantity: number) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // Update quantity if item already in cart
        const updatedQuantity = Math.min(
          existingItem.quantity + quantity,
          product.stock
        );
        
        return prevItems.map(item =>
          item.id === product.id
            ? {
                ...item,
                quantity: updatedQuantity,
                totalPrice: updatedQuantity * item.price,
              }
            : item
        );
      }
      
      // Add new item to cart
      const newItem = {
        ...product,
        quantity,
        totalPrice: (typeof product.price === 'number' ? product.price : parseFloat(product.price)) * quantity
      };
      
      // Show success notification
      toast({
        title: 'Ajouté au panier',
        description: `${quantity} ${quantity > 1 ? 'articles' : 'article'} de ${product.name} ${quantity > 1 ? 'ont été ajoutés' : 'a été ajouté'} au panier`,
        duration: 3000,
      });
      
      return [...prevItems, newItem];
    });
  };

  const removeFromCart = (productId: string) => {
    setItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? {
              ...item,
              quantity,
              totalPrice: quantity * item.price,
            }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  // Calculate totals
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
