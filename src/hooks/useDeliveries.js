// // hooks/useDeliveries.js
// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { deliveryAPI } from '../api/endpoints';

// // Get user's deliveries with filtering
// export const useDeliveries = (params) => {
//   return useQuery({
//     queryKey: ['deliveries', params],
//     queryFn: () => deliveryAPI.getMyDeliveries(params).then(res => res.data),
//   });
// };

// // Get single delivery by ID
// export const useDelivery = (id) => {
//   return useQuery({
//     queryKey: ['delivery', id],
//     queryFn: () => deliveryAPI.getDelivery(id).then(res => res.data.data),
//     enabled: !!id,
//   });
// };

// // Get delivery counts for tabs
// export const useDeliveryCounts = () => {
//   return useQuery({
//     queryKey: ['delivery-counts'],
//     queryFn: () => deliveryAPI.getMyDeliveries({ limit: 1 }).then(res => ({
//       upcoming: res.data.counts?.upcoming || 0,
//       delivered: res.data.counts?.delivered || 0,
//       overdue: res.data.counts?.overdue || 0,
//     })),
//   });
// };

// // Confirm delivery
// export const useConfirmDelivery = () => {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: ({ id, notes }) => deliveryAPI.confirmDelivery(id, { notes }),
//     onSuccess: (_, { id }) => {
//       queryClient.invalidateQueries({ queryKey: ['delivery', id] });
//       queryClient.invalidateQueries({ queryKey: ['deliveries'] });
//       queryClient.invalidateQueries({ queryKey: ['delivery-counts'] });
//     },
//   });
// };

// // Get deliveries by subscription
// export const useSubscriptionDeliveries = (subscriptionId, params) => {
//   return useQuery({
//     queryKey: ['subscription-deliveries', subscriptionId, params],
//     queryFn: () => deliveryAPI.getDeliveriesBySubscription(subscriptionId, params).then(res => res.data),
//     enabled: !!subscriptionId,
//   });
// };

// // Get delivery pause history
// export const useDeliveryPauseHistory = (id) => {
//   return useQuery({
//     queryKey: ['delivery-pause-history', id],
//     queryFn: () => deliveryAPI.getDeliveryPauseHistory(id).then(res => res.data),
//     enabled: !!id,
//   });
// };

// // Sync delivery with subscription
// export const useSyncDeliveryWithSubscription = () => {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (id) => deliveryAPI.syncDeliveryWithSubscription(id),
//     onSuccess: (_, id) => {
//       queryClient.invalidateQueries({ queryKey: ['delivery', id] });
//       queryClient.invalidateQueries({ queryKey: ['subscription-deliveries'] });
//     },
//   });
// };

// // Get remnant details
// export const useRemnant = () => {
//   return useQuery({
//     queryKey: ['remnant'],
//     queryFn: () => deliveryAPI.getMyRemnant().then(res => res.data.data),
//   });
// };

// // Request remnant delivery
// export const useRequestRemnantDelivery = () => {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (data) => deliveryAPI.requestRemnantDelivery(data),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['remnant'] });
//       queryClient.invalidateQueries({ queryKey: ['deliveries'] });
//       queryClient.invalidateQueries({ queryKey: ['delivery-counts'] });
//     },
//   });
// };

// // Confirm remnant entries
// export const useConfirmRemnant = () => {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (data) => deliveryAPI.confirmRemnantEntry(data),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['remnant'] });
//     },
//   });
// };



// // Get next upcoming delivery
// export const useNextDelivery = () => {
//   return useQuery({
//     queryKey: ['next-delivery'],
//     queryFn: () => deliveryAPI.getNextDelivery().then(res => res.data.data),
//   });
// };

// // Get deliveries by subscription with pause status
// export const useSubscriptionDeliveriesWithPause = (subscriptionId, includePaused = true) => {
//   return useQuery({
//     queryKey: ['subscription-deliveries-pause', subscriptionId, includePaused],
//     queryFn: () => deliveryAPI.getDeliveriesBySubscription(subscriptionId, { includePaused }).then(res => res.data),
//     enabled: !!subscriptionId,
//   });
// };


// // Sync delivery with subscription status
// export const useSyncDelivery = () => {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (deliveryId) => deliveryAPI.syncDeliveryWithSubscription(deliveryId),
//     onSuccess: (_, deliveryId) => {
//       queryClient.invalidateQueries({ queryKey: ['delivery', deliveryId] });
//       queryClient.invalidateQueries({ queryKey: ['subscription-deliveries-pause'] });
//     },
//   });
// };



















// hooks/useDeliveries.js
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { deliveryAPI } from '../api/endpoints';

// Get user's deliveries with filtering
export const useDeliveries = (params) => {
  return useQuery({
    queryKey: ['deliveries', params],
    queryFn: () => deliveryAPI.getMyDeliveries(params).then(res => res.data),
    // Refetch every 30 seconds to keep statuses in sync
    refetchInterval: 30000,
  });
};

// Get deliveries by subscription with pause status
export const useDeliveriesBySubscription = (subscriptionId, params) => {
  return useQuery({
    queryKey: ['deliveries-by-subscription', subscriptionId, params],
    queryFn: () => deliveryAPI.getDeliveriesBySubscription(subscriptionId, params).then(res => res.data),
    enabled: !!subscriptionId,
    refetchInterval: 30000,
  });
};

// Get single delivery by ID
export const useDelivery = (id) => {
  return useQuery({
    queryKey: ['delivery', id],
    queryFn: () => deliveryAPI.getDelivery(id).then(res => res.data.data),
    enabled: !!id,
    refetchInterval: 15000, // Refetch every 15 seconds for delivery details
  });
};

// Get delivery counts for tabs
export const useDeliveryCounts = () => {
  return useQuery({
    queryKey: ['delivery-counts'],
    queryFn: () => deliveryAPI.getMyDeliveries({ limit: 1 }).then(res => ({
      upcoming: res.data.counts?.upcoming || 0,
      delivered: res.data.counts?.delivered || 0,
      overdue: res.data.counts?.overdue || 0,
    })),
    refetchInterval: 30000,
  });
};

// Get delivery pause history
export const useDeliveryPauseHistory = (deliveryId) => {
  return useQuery({
    queryKey: ['delivery-pause-history', deliveryId],
    queryFn: () => deliveryAPI.getDeliveryPauseHistory(deliveryId).then(res => res.data),
    enabled: !!deliveryId,
  });
};

// Sync delivery with subscription (manual)
export const useSyncDelivery = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (deliveryId) => deliveryAPI.syncDeliveryWithSubscription(deliveryId),
    onSuccess: (_, deliveryId) => {
      queryClient.invalidateQueries({ queryKey: ['delivery', deliveryId] });
      queryClient.invalidateQueries({ queryKey: ['deliveries'] });
      queryClient.invalidateQueries({ queryKey: ['delivery-counts'] });
      queryClient.invalidateQueries({ queryKey: ['deliveries-by-subscription'] });
    },
  });
};

// Sync all deliveries for a subscription
export const useSyncAllDeliveries = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (subscriptionId) => {
      // First get all deliveries for the subscription
      const deliveries = await deliveryAPI.getDeliveriesBySubscription(subscriptionId);
      // Then sync each one
      const syncResults = await Promise.all(
        deliveries.data.data.map(delivery => 
          deliveryAPI.syncDeliveryWithSubscription(delivery._id)
        )
      );
      return syncResults;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['deliveries'] });
      queryClient.invalidateQueries({ queryKey: ['delivery-counts'] });
      queryClient.invalidateQueries({ queryKey: ['deliveries-by-subscription'] });
    },
  });
};

// Confirm delivery
export const useConfirmDelivery = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, notes }) => deliveryAPI.confirmDelivery(id, { notes }),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['delivery', id] });
      queryClient.invalidateQueries({ queryKey: ['deliveries'] });
      queryClient.invalidateQueries({ queryKey: ['delivery-counts'] });
      queryClient.invalidateQueries({ queryKey: ['remnant'] });
    },
  });
};

// Get deliveries by subscription
export const useSubscriptionDeliveries = (subscriptionId, params) => {
  return useQuery({
    queryKey: ['subscription-deliveries', subscriptionId, params],
    queryFn: () => deliveryAPI.getDeliveriesBySubscription(subscriptionId, params).then(res => res.data),
    enabled: !!subscriptionId,
  });
};

// Get remnant details
export const useRemnant = () => {
  return useQuery({
    queryKey: ['remnant'],
    queryFn: () => deliveryAPI.getMyRemnant().then(res => res.data.data),
    refetchInterval: 30000,
  });
};

// Request remnant delivery
export const useRequestRemnantDelivery = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data) => deliveryAPI.requestRemnantDelivery(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['remnant'] });
      queryClient.invalidateQueries({ queryKey: ['deliveries'] });
      queryClient.invalidateQueries({ queryKey: ['delivery-counts'] });
    },
  });
};

// Confirm remnant entries
export const useConfirmRemnant = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data) => deliveryAPI.confirmRemnantEntry(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['remnant'] });
    },
  });
};

// Get next upcoming delivery
export const useNextDelivery = () => {
  return useQuery({
    queryKey: ['next-delivery'],
    queryFn: () => deliveryAPI.getNextDelivery().then(res => res.data.data),
    refetchInterval: 30000,
  });
};