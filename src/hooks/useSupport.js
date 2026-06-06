import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supportAPI } from '../api/endpoints';

export function useTickets(params) {
  return useQuery({
    queryKey: ['tickets', params],
    queryFn: () => supportAPI.getTickets(params).then(res => res.data.data),
  });
}

export function useTicket(id) {
  return useQuery({
    queryKey: ['ticket', id],
    queryFn: () => supportAPI.getTicket(id).then(res => res.data.data),
    enabled: !!id,
  });
}

export function useCreateTicket() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (formData) => supportAPI.createTicket(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
  });
}

export function useAddResponse() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, formData }) => supportAPI.addResponse(id, formData),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['ticket', variables.id] });
    },
  });
}

export function useCloseTicket() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id) => supportAPI.closeTicket(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['ticket', id] });
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
  });
}