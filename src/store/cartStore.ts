import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Cart } from '../types';
import { CART_CONFIG } from '../utils/constants';

interface CartState extends Cart {
  // Acciones del carrito
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (itemId: string, variationId?: number) => void;
  updateQuantity: (itemId: string, quantity: number, variationId?: number) => void;
  clearCart: () => void;
  
  // Utilidades
  getItemQuantity: (itemId: string, variationId?: number) => number;
  isItemInCart: (itemId: string, variationId?: number) => boolean;
}

const calculateTotals = (items: CartItem[]): Pick<Cart, 'total' | 'itemCount'> => {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  return { total, itemCount };
};

const createCartKey = (itemId: string, variationId?: number): string => {
  return variationId ? `${itemId}-${variationId}` : itemId;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,

      addItem: (newItem) => {
        const quantity = newItem.quantity || 1;
        const itemKey = createCartKey(newItem.id, newItem.variationId);
        
        set((state) => {
          // Verificar límites
          if (state.itemCount >= CART_CONFIG.maxItems) {
            throw new Error(`No puedes agregar más de ${CART_CONFIG.maxItems} productos al carrito`);
          }

          const existingItemIndex = state.items.findIndex(
            item => createCartKey(item.id, item.variationId) === itemKey
          );

          let newItems: CartItem[];

          if (existingItemIndex >= 0) {
            // Actualizar cantidad del item existente
            const existingItem = state.items[existingItemIndex];
            const newQuantity = Math.min(
              existingItem.quantity + quantity,
              Math.min(CART_CONFIG.maxQuantityPerItem, existingItem.availableQuantity)
            );

            newItems = state.items.map((item, index) =>
              index === existingItemIndex
                ? { ...item, quantity: newQuantity }
                : item
            );
          } else {
            // Agregar nuevo item
            const finalQuantity = Math.min(
              quantity,
              Math.min(CART_CONFIG.maxQuantityPerItem, newItem.availableQuantity)
            );

            const cartItem: CartItem = {
              ...newItem,
              quantity: finalQuantity
            };

            newItems = [...state.items, cartItem];
          }

          const totals = calculateTotals(newItems);
          
          return {
            items: newItems,
            ...totals
          };
        });
      },

      removeItem: (itemId, variationId) => {
        set((state) => {
          const itemKey = createCartKey(itemId, variationId);
          const newItems = state.items.filter(
            item => createCartKey(item.id, item.variationId) !== itemKey
          );
          
          const totals = calculateTotals(newItems);
          
          return {
            items: newItems,
            ...totals
          };
        });
      },

      updateQuantity: (itemId, quantity, variationId) => {
        if (quantity <= 0) {
          get().removeItem(itemId, variationId);
          return;
        }

        set((state) => {
          const itemKey = createCartKey(itemId, variationId);
          const newItems = state.items.map(item => {
            if (createCartKey(item.id, item.variationId) === itemKey) {
              const finalQuantity = Math.min(
                quantity,
                Math.min(CART_CONFIG.maxQuantityPerItem, item.availableQuantity)
              );
              return { ...item, quantity: finalQuantity };
            }
            return item;
          });

          const totals = calculateTotals(newItems);
          
          return {
            items: newItems,
            ...totals
          };
        });
      },

      clearCart: () => {
        set({
          items: [],
          total: 0,
          itemCount: 0
        });
      },

      getItemQuantity: (itemId, variationId) => {
        const itemKey = createCartKey(itemId, variationId);
        const item = get().items.find(
          item => createCartKey(item.id, item.variationId) === itemKey
        );
        return item?.quantity || 0;
      },

      isItemInCart: (itemId, variationId) => {
        return get().getItemQuantity(itemId, variationId) > 0;
      }
    }),
    {
      name: CART_CONFIG.storageKey,
      // Solo persistir los datos del carrito, no las funciones
      partialize: (state) => ({
        items: state.items,
        total: state.total,
        itemCount: state.itemCount
      } as Partial<CartState>)
    }
  )
);