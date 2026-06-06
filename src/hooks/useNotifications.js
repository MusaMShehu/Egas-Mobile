import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../api/client';
import useNotificationStore from '../stores/notificationStore';

// Fetch notifications
export function useNotifications(params = {}) {
  const setNotifications = useNotificationStore(s => s.setNotifications);
  
  return useQuery({
    queryKey: ['notifications', params],
    queryFn: () => apiClient.get('/notifications/user/me', { params }).then(res => {
      const data = res.data.data || res.data;
      setNotifications(data.notifications || []);
      return data;
    }),
  });
}

// Mark notification as read
export function useMarkAsRead() {
  const queryClient = useQueryClient();
  const markAsRead = useNotificationStore(s => s.markAsRead);
  
  return useMutation({
    mutationFn: (notificationId) => 
      apiClient.put(`/notifications/${notificationId}/read`),
    onSuccess: (_, notificationId) => {
      markAsRead(notificationId);
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

// Mark all as read
export function useMarkAllAsRead() {
  const queryClient = useQueryClient();
  const markAllAsRead = useNotificationStore(s => s.markAllAsRead);
  
  return useMutation({
    mutationFn: () => apiClient.put('/notifications/mark-all-read'),
    onSuccess: () => {
      markAllAsRead();
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

// Send notification (admin)
export function useSendNotification() {
  return useMutation({
    mutationFn: (data) => apiClient.post('/notifications/send', data),
  });
}