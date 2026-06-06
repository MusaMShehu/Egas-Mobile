import { create } from 'zustand';
import { secureStorage } from '../utils/secureStorage';
import { authAPI } from '../api/endpoints';
import { router } from 'expo-router';

const useAuthStore = create((set, get) => ({
  // State
  user: null,
  isAuthenticated: false,
  isLoading: true,
  isInitialized: false,

  // Initialize - Check stored auth state
  initialize: async () => {
    try {
      const [token, userData] = await Promise.all([
        secureStorage.getAccessToken(),
        secureStorage.getUserData(),
      ]);

      if (token && userData) {
        set({
          user: userData,
          isAuthenticated: true,
          isLoading: false,
          isInitialized: true,
        });
      } else {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          isInitialized: true,
        });
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        isInitialized: true,
      });
    }
  },

  // Login
  login: async (email, password) => {
    try {
      set({ isLoading: true });
      
      const response = await authAPI.login({ email, password });
      const { user, tokens } = response.data.data;

      // Store tokens and user data securely
      await Promise.all([
        secureStorage.setAccessToken(tokens.accessToken),
        secureStorage.setRefreshToken(tokens.refreshToken),
        secureStorage.setUserData(user),
      ]);

      set({
        user,
        isAuthenticated: true,
        isLoading: false,
      });

      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      const message = error.response?.data?.message || 'Login failed';
      throw new Error(message);
    }
  },

  // Register
  register: async (formData) => {
    try {
      set({ isLoading: true });
      
      const response = await authAPI.register(formData);
      const { user, tokens } = response.data.data;

      await Promise.all([
        secureStorage.setAccessToken(tokens.accessToken),
        secureStorage.setRefreshToken(tokens.refreshToken),
        secureStorage.setUserData(user),
      ]);

      set({
        user,
        isAuthenticated: true,
        isLoading: false,
      });

      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      const message = error.response?.data?.message || 'Registration failed';
      throw new Error(message);
    }
  },

  // Logout
  logout: async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.warn('Logout API call failed:', error);
    } finally {
      await secureStorage.clearAll();
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
      router.replace('/(auth)/login');
    }
  },

  // Update User
  updateUser: async (userData) => {
    const updatedUser = { ...get().user, ...userData };
    await secureStorage.setUserData(updatedUser);
    set({ user: updatedUser });
  },

  // Check if admin
  isAdmin: () => {
    const user = get().user;
    return user?.role === 'admin';
  },
}));

export default useAuthStore;

