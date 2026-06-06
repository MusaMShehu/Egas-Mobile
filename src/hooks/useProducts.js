import { useQuery } from '@tanstack/react-query';
import { productAPI } from '../api/endpoints';

export function useProducts(params) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => productAPI.getAll().then(res => res.data.data),
    staleTime: 5 * 60 * 1000,
  });
}

export function useProduct(id) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productAPI.getById(id).then(res => res.data.data),
    enabled: !!id,
  });
}