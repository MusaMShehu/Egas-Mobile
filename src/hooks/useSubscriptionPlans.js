// hooks/useSubscriptionPlans.js
import { useQuery, useMutation } from '@tanstack/react-query';
import { subscriptionPlanAPI } from '../api/endpoints';

// Get all subscription plans
export const useSubscriptionPlans = () => {
  return useQuery({
    queryKey: ['subscription-plans'],
    queryFn: () => subscriptionPlanAPI.getAll().then(res => res.data.data),
  });
};

// Get single subscription plan
export const useSubscriptionPlan = (id) => {
  return useQuery({
    queryKey: ['subscription-plan', id],
    queryFn: () => subscriptionPlanAPI.getById(id).then(res => res.data.data),
    enabled: !!id,
  });
};

// Get plans by type
export const usePlansByType = (type) => {
  return useQuery({
    queryKey: ['subscription-plans', type],
    queryFn: () => subscriptionPlanAPI.getByType(type).then(res => res.data.data),
    enabled: !!type,
  });
};

// Get popular plans
export const usePopularPlans = () => {
  return useQuery({
    queryKey: ['subscription-plans-popular'],
    queryFn: () => subscriptionPlanAPI.getPopular().then(res => res.data.data),
  });
};

// Calculate price for a plan
export const useCalculatePrice = () => {
  return useMutation({
    mutationFn: ({ planId, cylinderSize, months, frequency }) =>
      subscriptionPlanAPI.calculatePrice(planId, { cylinderSize, months, frequency }),
  });
};