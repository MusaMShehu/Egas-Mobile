import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authAPI } from '../api/endpoints';
import useAuthStore from '../stores/authStore';

// Fetch Profile
export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => authAPI.getProfile().then(res => res.data.data),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// Update Profile
export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const updateUser = useAuthStore(state => state.updateUser);

  return useMutation({
    mutationFn: (data) => authAPI.updateProfile(data),
    onSuccess: (response) => {
      updateUser(response.data.data);
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}

// Change Password
export function useChangePassword() {
  return useMutation({
    mutationFn: (data) => authAPI.updatePassword(data),
  });
}

// Forgot Password
export function useForgotPassword() {
  return useMutation({
    mutationFn: (email) => authAPI.forgotPassword(email),
  });
}

// Reset Password
export function useResetPassword() {
  return useMutation({
    mutationFn: ({ token, password }) => authAPI.resetPassword(token, password),
  });
}

// Update Preferences
export function useUpdatePreferences() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => authAPI.updatePreferences(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
}

// Delete Account
export function useDeleteAccount() {
  const logout = useAuthStore(state => state.logout);

  return useMutation({
    mutationFn: () => authAPI.deleteAccount(),
    onSuccess: () => {
      logout();
    },
  });
}
