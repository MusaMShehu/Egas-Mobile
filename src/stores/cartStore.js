import { create } from 'zustand';
import { cartAPI } from '../api/endpoints';

const useCartStore = create((set, get) => ({
  // State
  items: [],
  isLoading: false,
  error: null,

  // Fetch Cart
  fetchCart: async () => {
    try {
      set({ isLoading: true, error: null });
      const response = await cartAPI.getCart();
      set({
        items: response.data.items || [],
        isLoading: false,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error.response?.data?.message || 'Failed to fetch cart',
      });
    }
  },

  // Add to Cart
  addToCart: async (productId, quantity = 1) => {
    try {
      set({ isLoading: true, error: null });
      await cartAPI.addToCart({ productId, quantity });
      await get().fetchCart();
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  // Update Quantity
  updateQuantity: async (productId, quantity) => {
    try {
      set({ isLoading: true, error: null });
      await cartAPI.updateCart({
        updates: [{ productId, quantity }],
      });
      await get().fetchCart();
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  // Remove Item
  removeItem: async (productId) => {
    try {
      set({ isLoading: true, error: null });
      await cartAPI.removeItem(productId);
      await get().fetchCart();
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  // Clear Cart
  clearCart: async () => {
    try {
      set({ isLoading: true, error: null });
      await cartAPI.clearCart();
      set({ items: [], isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  // Get total
  getTotal: () => {
    return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  // Get item count
  getItemCount: () => {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  },
}));

export default useCartStore;