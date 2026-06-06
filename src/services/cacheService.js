import StorageService from './storageService';

class CacheService {
  static async getCachedData(key, expiryMinutes = 5) {
    try {
      const cached = await StorageService.get(key);
      
      if (!cached) return null;
      
      const { data, timestamp } = cached;
      const now = Date.now();
      const expiryMs = expiryMinutes * 60 * 1000;
      
      if (now - timestamp > expiryMs) {
        await StorageService.remove(key);
        return null;
      }
      
      return data;
    } catch (error) {
      console.error('Cache get error:', error);
      return null;
    }
  }

  static async setCachedData(key, data) {
    try {
      await StorageService.set(key, {
        data,
        timestamp: Date.now(),
      });
      return true;
    } catch (error) {
      console.error('Cache set error:', error);
      return false;
    }
  }

  static async clearCache(pattern = '') {
    try {
      const keys = await StorageService.getAllKeys();
      const filteredKeys = pattern
        ? keys.filter(key => key.includes(pattern))
        : keys;
      
      await Promise.all(filteredKeys.map(key => StorageService.remove(key)));
      return filteredKeys.length;
    } catch (error) {
      console.error('Cache clear error:', error);
      return 0;
    }
  }
}

export default CacheService;