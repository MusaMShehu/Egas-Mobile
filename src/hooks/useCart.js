import { useEffect } from 'react';
import useCartStore from '../stores/cartStore';

export function useCart() {
  const store = useCartStore();

  useEffect(() => {
    store.fetchCart();
  }, []);

  return {
    items: store.items,
    isLoading: store.isLoading,
    error: store.error,
    addToCart: store.addToCart,
    updateQuantity: store.updateQuantity,
    removeItem: store.removeItem,
    clearCart: store.clearCart,
    getTotal: store.getTotal,
    getItemCount: store.getItemCount,
    refreshCart: store.fetchCart,
  };
}