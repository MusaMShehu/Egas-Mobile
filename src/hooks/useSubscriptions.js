// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { subscriptionAPI } from '../api/endpoints';

// export function useMySubscriptions() {
//   return useQuery({
//     queryKey: ['my-subscriptions'],
//     queryFn: () => subscriptionAPI.getMySubscriptions().then(res => res.data.data),
//   });
// }

// export function useSubscription(id) {
//   return useQuery({
//     queryKey: ['subscription', id],
//     queryFn: () => subscriptionAPI.getById(id).then(res => res.data.data),
//     enabled: !!id,
//   });
// }

// export function useCreateSubscription() {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (data) => subscriptionAPI.create(data),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['my-subscriptions'] });
//       queryClient.invalidateQueries({ queryKey: ['dashboard'] });
//     },
//   });
// }

// export function usePauseSubscription() {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (id) => subscriptionAPI.pause(id),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['my-subscriptions'] });
//       queryClient.invalidateQueries({ queryKey: ['subscription'] });
//     },
//   });
// }

// export function useResumeSubscription() {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (id) => subscriptionAPI.resume(id),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['my-subscriptions'] });
//       queryClient.invalidateQueries({ queryKey: ['subscription'] });
//     },
//   });
// }

// export function useCancelSubscription() {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (id) => subscriptionAPI.cancel(id),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['my-subscriptions'] });
//       queryClient.invalidateQueries({ queryKey: ['subscription'] });
//     },
//   });
// }

// export function useRenewSubscription() {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (id) => subscriptionAPI.renew(id),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['my-subscriptions'] });
//     },
//   });
// }

// export function useSubscriptionDeliveries(id, params) {
//   return useQuery({
//     queryKey: ['subscription-deliveries', id, params],
//     queryFn: () => subscriptionAPI.getDeliveries(id, params).then(res => res.data.data),
//     enabled: !!id,
//   });
// }















// hooks/useSubscriptions.js - Update with better error handling
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { subscriptionAPI } from '../api/endpoints';

export function useMySubscriptions() {
  return useQuery({
    queryKey: ['my-subscriptions'],
    queryFn: () => subscriptionAPI.getMySubscriptions().then(res => res.data.data),
    staleTime: 30000, // 30 seconds
  });
}

export function useSubscription(id) {
  return useQuery({
    queryKey: ['subscription', id],
    queryFn: () => subscriptionAPI.getById(id).then(res => res.data.data),
    enabled: !!id,
    staleTime: 30000,
  });
}

export function useCreateSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data) => {
      const response = await subscriptionAPI.create(data);
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['my-subscriptions'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['wallet-balance'] });
    },
    onError: (error) => {
      console.error('Subscription creation error:', error);
      throw error;
    },
  });
}

export function useVerifySubscriptionPayment() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (reference) => subscriptionAPI.verify(reference),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-subscriptions'] });
      queryClient.invalidateQueries({ queryKey: ['subscription'] });
      queryClient.invalidateQueries({ queryKey: ['wallet-balance'] });
    },
  });
}

export function usePauseSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id) => subscriptionAPI.pause(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['my-subscriptions'] });
      queryClient.invalidateQueries({ queryKey: ['subscription', id] });
    },
  });
}

export function useResumeSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id) => subscriptionAPI.resume(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['my-subscriptions'] });
      queryClient.invalidateQueries({ queryKey: ['subscription', id] });
    },
  });
}

export function useCancelSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id) => subscriptionAPI.cancel(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['my-subscriptions'] });
      queryClient.invalidateQueries({ queryKey: ['subscription', id] });
    },
  });
}

export function useRenewSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id) => subscriptionAPI.renew(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-subscriptions'] });
    },
  });
}

export function useSubscriptionDeliveries(id, params) {
  return useQuery({
    queryKey: ['subscription-deliveries', id, params],
    queryFn: () => subscriptionAPI.getDeliveries(id, params).then(res => res.data.data),
    enabled: !!id,
  });
}

// New: Check subscription payment status
export function useSubscriptionPaymentStatus(reference) {
  return useQuery({
    queryKey: ['subscription-payment', reference],
    queryFn: () => subscriptionAPI.verify(reference).then(res => res.data),
    enabled: !!reference,
    retry: 3,
    retryDelay: 2000,
  });
}