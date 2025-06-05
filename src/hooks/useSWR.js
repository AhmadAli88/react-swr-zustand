import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { authApi } from '@/api/authApi';
import useAuthStore from '@/store/authStore';
import { toast } from 'react-toastify';

// Profile data hook
export const useProfile = () => {
  const { isAuthenticated, token } = useAuthStore();
  
  const { data, error, isLoading, mutate } = useSWR(
    isAuthenticated && token ? '/user-profile' : null,
    {
      refreshInterval: 0,
      revalidateOnFocus: false,
      onError: (err) => {
        console.error('Profile fetch error:', err);
        if (err?.response?.status === 401) {
          useAuthStore.getState().clearUser();
        }
      }
    }
  );

  return {
    profile: data,
    isLoading,
    error,
    mutate,
    refresh: () => mutate()
  };
};

// Update profile mutation
export const useUpdateProfile = () => {
  const { mutate: mutateProfile } = useProfile();
  
  const { trigger, isMutating, error } = useSWRMutation(
    '/profile',
    async (url, { arg }) => {
      const response = await authApi.updateProfile(arg);
      return response;
    },
    {
      onSuccess: (data) => {
        toast.success('Profile updated successfully');
        // Optimistically update the cache
        mutateProfile(data, { revalidate: false });
      },
      onError: (err) => {
        console.error('Profile update error:', err);
        const errorMessage = err?.response?.data?.message || 'Failed to update profile';
        toast.error(errorMessage);
      }
    }
  );

  return {
    updateProfile: trigger,
    isLoading: isMutating,
    error
  };
};

// Generic data fetching hook
export const useData = (key, options = {}) => {
  const { isAuthenticated } = useAuthStore();
  
  const { data, error, isLoading, mutate } = useSWR(
    isAuthenticated ? key : null,
    {
      refreshInterval: 0,
      revalidateOnFocus: false,
      ...options
    }
  );

  return {
    data,
    isLoading,
    error,
    mutate,
    refresh: () => mutate()
  };
};

// Dashboard stats hook
export const useDashboardStats = () => {
  return useData('/dashboard/stats', {
    refreshInterval: 30000, // Refresh every 30 seconds
    revalidateOnFocus: true
  });
};

// Users list hook (for admin)
export const useUsers = (page = 1, limit = 10) => {
  const { hasRole } = useAuthStore();
  
  return useData(
    hasRole('admin') ? `/users?page=${page}&limit=${limit}` : null,
    {
      refreshInterval: 60000 // Refresh every minute
    }
  );
};

// Projects hook
export const useProjects = () => {
  return useData('/projects', {
    refreshInterval: 0,
    revalidateOnFocus: true
  });
};

// Notifications hook
export const useNotifications = () => {
  return useData('/notifications', {
    refreshInterval: 10000, // Refresh every 10 seconds
    revalidateOnFocus: true
  });
};

// Generic mutation hook
export const useMutation = (key, mutationFn, options = {}) => {
  const { trigger, isMutating, error, data } = useSWRMutation(
    key,
    mutationFn,
    {
      onSuccess: (data) => {
        if (options.successMessage) {
          toast.success(options.successMessage);
        }
        options.onSuccess?.(data);
      },
      onError: (err) => {
        console.error('Mutation error:', err);
        const errorMessage = err?.response?.data?.message || options.errorMessage || 'Operation failed';
        toast.error(errorMessage);
        options.onError?.(err);
      },
      ...options
    }
  );

  return {
    trigger,
    isLoading: isMutating,
    error,
    data
  };
};