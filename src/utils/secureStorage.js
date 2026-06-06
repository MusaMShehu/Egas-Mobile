import * as SecureStore from 'expo-secure-store';

const ACCESS_TOKEN_KEY = 'egas_access_token';
const REFRESH_TOKEN_KEY = 'egas_refresh_token';
const USER_DATA_KEY = 'egas_user_data';

export const secureStorage = {
  // Access Token
  async getAccessToken() {
    return await SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
  },
  async setAccessToken(token) {
    await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, token);
  },
  async removeAccessToken() {
    await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  },

  // Refresh Token
  async getRefreshToken() {
    return await SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
  },
  async setRefreshToken(token) {
    await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, token);
  },
  async removeRefreshToken() {
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
  },

  // User Data
  async getUserData() {
    const data = await SecureStore.getItemAsync(USER_DATA_KEY);
    return data ? JSON.parse(data) : null;
  },
  async setUserData(user) {
    await SecureStore.setItemAsync(USER_DATA_KEY, JSON.stringify(user));
  },
  async removeUserData() {
    await SecureStore.deleteItemAsync(USER_DATA_KEY);
  },

  // Clear All
  async clearAll() {
    await Promise.all([
      this.removeAccessToken(),
      this.removeRefreshToken(),
      this.removeUserData(),
    ]);
  }
};

