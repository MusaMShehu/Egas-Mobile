import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { orderAPI } from '../api/endpoints';

export function useOrders(params) {
  return useQuery({
    queryKey: ['orders', params],
    queryFn: () => orderAPI.getAll(params).then(res => res.data.data),
  });
}

export function useOrder(id) {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () => orderAPI.getById(id).then(res => res.data.data),
    enabled: !!id,
  });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data) => orderAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    },
  });
}

export function useVerifyOrder() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (reference) => orderAPI.verify(reference),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useDeleteOrder() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id) => orderAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}