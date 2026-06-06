// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import { walletAPI } from '../api/endpoints';

// export function useWalletBalance() {
//   return useQuery({
//     queryKey: ['wallet-balance'],
//     queryFn: () => walletAPI.getBalance().then(res => res.data.balance || res.data),
//   });
// }

// export function useWalletHistory(params) {
//   return useQuery({
//     queryKey: ['wallet-history', params],
//     queryFn: () => walletAPI.getHistory(params).then(res => res.data),
//   });
// }

// export function useTopupWallet() {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (amount) => walletAPI.topup(amount),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['wallet-balance'] });
//     },
//   });
// }

// export function useVerifyTopup() {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (reference) => walletAPI.verifyTopup(reference),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['wallet-balance'] });
//       queryClient.invalidateQueries({ queryKey: ['wallet-history'] });
//     },
//   });
// }



















// // hooks/useWallet.js
// import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
// import { walletAPI } from '../api/endpoints';

// export function useWalletBalance() {
//   return useQuery({
//     queryKey: ['wallet-balance'],
//     queryFn: () => walletAPI.getBalance().then(res => res.data.balance || 0),
//     staleTime: 5 * 60 * 1000,
//   });
// }

// // Paginated wallet history
// export function useWalletHistory(page = 1, limit = 10) {
//   return useQuery({
//     queryKey: ['wallet-history', page, limit],
//     queryFn: () => walletAPI.getHistory(page, limit).then(res => res.data),
//     keepPreviousData: true,
//   });
// }

// // Infinite scroll version (alternative)
// export function useInfiniteWalletHistory(limit = 10) {
//   return useInfiniteQuery({
//     queryKey: ['wallet-history-infinite'],
//     queryFn: ({ pageParam = 1 }) => 
//       walletAPI.getHistory(pageParam, limit).then(res => res.data),
//     getNextPageParam: (lastPage) => {
//       if (lastPage.pagination?.hasNext) {
//         return lastPage.pagination.current + 1;
//       }
//       return undefined;
//     },
//     initialPageParam: 1,
//   });
// }

// export function useTopupWallet() {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (amount) => walletAPI.topup(amount),
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['wallet-balance'] });
//     },
//   });
// }

// export function useVerifyTopup() {
//   const queryClient = useQueryClient();
  
//   return useMutation({
//     mutationFn: (reference) => walletAPI.verifyTopup(reference),
//     onSuccess: (data) => {
//       queryClient.invalidateQueries({ queryKey: ['wallet-balance'] });
//       queryClient.invalidateQueries({ queryKey: ['wallet-history'] });
//     },
//   });
// }










// hooks/useWallet.js
import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { walletAPI } from '../api/endpoints';

export function useWalletBalance() {
  return useQuery({
    queryKey: ['wallet-balance'],
    queryFn: () => walletAPI.getBalance().then(res => res.data.balance || 0),
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });
}

// Paginated wallet history
export function useWalletHistory(page = 1, limit = 10) {
  return useQuery({
    queryKey: ['wallet-history', page, limit],
    queryFn: () => walletAPI.getHistory(page, limit).then(res => res.data),
    keepPreviousData: true,
    retry: 1,
  });
}

// Infinite scroll version (alternative)
export function useInfiniteWalletHistory(limit = 10) {
  return useInfiniteQuery({
    queryKey: ['wallet-history-infinite'],
    queryFn: ({ pageParam = 1 }) => 
      walletAPI.getHistory(pageParam, limit).then(res => res.data),
    getNextPageParam: (lastPage) => {
      if (lastPage.pagination?.hasNext) {
        return lastPage.pagination.current + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });
}

export function useTopupWallet() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (amount) => {
      try {
        const response = await walletAPI.topup(amount);
        // console.log('Topup response:', response);
        
        // Handle different response structures
        if (response.data) {
          return response.data;
        }
        return response;
      } catch (error) {
        // console.error('Topup error details:', error.response?.data || error.message);
        throw error;
      }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['wallet-balance'] });
      // console.log('Topup successful:', data);
    },
    onError: (error) => {
      // console.error('Topup mutation error:', error);
    },
  });
}

export function useVerifyTopup() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (reference) => {
      try {
        const response = await walletAPI.verifyTopup(reference);
        // console.log('Verify response:', response);
        
        if (response.data) {
          return response.data;
        }
        return response;
      } catch (error) {
        // console.error('Verify error details:', error.response?.data || error.message);
        throw error;
      }
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['wallet-balance'] });
      queryClient.invalidateQueries({ queryKey: ['wallet-history'] });
      // console.log('Verification successful:', data);
    },
    onError: (error) => {
      // console.error('Verification error:', error);
    },
  });
}