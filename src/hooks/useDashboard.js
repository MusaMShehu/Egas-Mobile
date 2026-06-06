import { useQuery } from '@tanstack/react-query';
import { dashboardAPI } from '../api/endpoints';

export function useDashboard() {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: () => dashboardAPI.getStats().then(res => res.data.data),
    staleTime: 60 * 1000, // 1 minute
  });
}