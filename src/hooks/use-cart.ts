
'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: string;
  stock: number;
  unit: string;
  rating: number;
  discount?: number;
  farmer: string;
  quantity: number;
  totalPrice: number;
}

interface CartState {
  items: CartItem[];
  addToCart: (product: Omit<CartItem, 'quantity' | 'totalPrice'>, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,
      addToCart: (product, quantity = 1) => set((state) => {
        // S'assurer que state.items existe et est un tableau
        const currentItems = Array.isArray(state.items) ? state.items : [];
        
        const existingItem = currentItems.find(item => item?.id === product?.id);
        
        if (existingItem) {
          // Mise à jour de la quantité si l'article est déjà dans le panier
          const updatedQuantity = Math.min(
            (existingItem?.quantity || 0) + quantity,
            product?.stock || 0
          );
          
          const updatedItems = currentItems.map(item =>
            item?.id === product?.id
              ? {
                  ...item,
                  quantity: updatedQuantity,
                  totalPrice: updatedQuantity * (item?.price || 0),
                }
              : item
          ).filter(Boolean); // Filtrer les éléments undefined
          
          return {
            items: updatedItems,
            totalItems: updatedItems.reduce((sum, item) => sum + (item?.quantity || 0), 0),
            totalPrice: updatedItems.reduce((sum, item) => sum + (item?.totalPrice || 0), 0),
          };
        }
        
        // Ajouter un nouvel article au panier
        const newItem = {
          ...product,
          quantity: Math.min(quantity, product?.stock || 0),
          totalPrice: (product?.price || 0) * Math.min(quantity, product?.stock || 0),
        };
        
        const updatedItems = [...currentItems, newItem];
        
        return {
          items: updatedItems,
          totalItems: updatedItems.reduce((sum, item) => sum + (item?.quantity || 0), 0),
          totalPrice: updatedItems.reduce((sum, item) => sum + (item?.totalPrice || 0), 0),
        };
      }),
      
      removeFromCart: (productId) =>
        set((state) => {
          // S'assurer que state.items existe et est un tableau
          const currentItems = Array.isArray(state.items) ? state.items : [];
          
          const updatedItems = currentItems.filter((item) => item?.id !== productId);
          
          return {
            items: updatedItems,
            totalItems: updatedItems.reduce((sum, item) => sum + (item?.quantity || 0), 0),
            totalPrice: updatedItems.reduce((sum, item) => sum + (item?.totalPrice || 0), 0),
          };
        }),
        
      updateQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return state;
          }
          
          // S'assurer que state.items existe et est un tableau
          const currentItems = Array.isArray(state.items) ? state.items : [];
          
          const updatedItems = currentItems.map((item) =>
            item?.id === productId
              ? {
                  ...item,
                  quantity: Math.min(quantity, item?.stock || quantity),
                  totalPrice: Math.min(quantity, item?.stock || quantity) * (item?.price || 0),
                }
              : item
          ).filter(Boolean); // Filtrer les éléments undefined
          
          return {
            items: updatedItems,
            totalItems: updatedItems.reduce((sum, item) => sum + (item?.quantity || 0), 0),
            totalPrice: updatedItems.reduce((sum, item) => sum + (item?.totalPrice || 0), 0),
          };
        }),
        
      clearCart: () => ({ items: [], totalItems: 0, totalPrice: 0 }),
    }),
    {
      name: 'cart-storage', 
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
