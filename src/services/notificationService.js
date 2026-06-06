import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import apiClient from '../api/client';

class NotificationService {
  // Initialize push notifications
  static async init() {
    try {
      // Request permissions
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.log('Failed to get push token for push notification!');
        return;
      }

      // Get Expo push token
      const token = await Notifications.getExpoPushTokenAsync({
        projectId: process.env.EXPO_PUBLIC_PROJECT_ID,
      });

      // Send token to backend
      await apiClient.post('/notifications/token', {
        token: token.data,
        platform: Platform.OS,
        preferences: {
          pushNotifications: true,
          promotional: true,
          orderUpdates: true,
          subscriptionReminders: true,
        },
      });

      console.log('Push notification token registered');

      // Set up notification handler
      Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: true,
        }),
      });

      // Handle notification response
      Notifications.addNotificationResponseReceivedListener(response => {
        console.log('Notification response:', response);
        // Navigate based on notification data
      });

      return token.data;
    } catch (error) {
      console.error('Notification initialization error:', error);
    }
  }

  // Schedule local notification
  static async scheduleLocalNotification(title, body, data = {}, trigger = null) {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          data,
        },
        trigger: trigger || null,
      });
    } catch (error) {
      console.error('Failed to schedule notification:', error);
    }
  }
}

export default NotificationService;