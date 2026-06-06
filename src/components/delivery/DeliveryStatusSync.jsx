// components/delivery/DeliveryStatusSync.jsx
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { useToast } from '../../contexts/ToastContext';
import { useSyncDelivery } from '../../hooks/useDeliveries';

// This component can be used on the deliveries list screen
export const useDeliveryAutoSync = (deliveryId) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const { mutate: syncDelivery } = useSyncDelivery();

  // Auto-sync when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      if (deliveryId) {
        syncDelivery(deliveryId, {
          onError: (error) => {
            console.error('Auto-sync failed:', error);
          },
        });
      }
    }, [deliveryId])
  );

  // Also sync when app comes back to foreground
  useEffect(() => {
    const syncOnForeground = () => {
      if (deliveryId) {
        syncDelivery(deliveryId);
      }
    };

    // Listen for app state changes (you'll need to implement this)
    AppState.addEventListener('change', syncOnForeground);
    
    return () => {
      AppState.removeEventListener('change', syncOnForeground);
    };
  }, [deliveryId]);
};

// Manual sync button component
export const SyncButton = ({ deliveryId, onSyncComplete }) => {
  const { mutate: syncDelivery, isPending } = useSyncDelivery();
  const { showToast } = useToast();

  const handleSync = () => {
    syncDelivery(deliveryId, {
      onSuccess: (result) => {
        showToast('Delivery status synced successfully', 'success');
        onSyncComplete?.();
      },
      onError: (error) => {
        showToast(error.response?.data?.message || 'Sync failed', 'error');
      },
    });
  };

  return { handleSync, isSyncing: isPending };
};