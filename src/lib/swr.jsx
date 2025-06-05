import { SWRConfig } from 'swr';
import apiClient from '@/api/client';
import useAuthStore from '@/store/authStore';

// Default fetcher function for SWR
export const fetcher = async (url) => {
  try {
    const response = await apiClient.get(url);
    return response.data;
  } catch (error) {
    // Handle errors appropriately
    if (error.response?.status === 401) {
      useAuthStore.getState().clearUser();
      throw new Error('Unauthorized');
    }
    throw error;
  }
};
// SWR configuration
export const swrConfig = {
  fetcher,
  revalidateOnFocus: false,
  revalidateOnReconnect: true,
  refreshInterval: 0, // Disable automatic refresh, enable as needed
  errorRetryCount: 3,
  errorRetryInterval: 5000,
  dedupingInterval: 2000,
  onError: (error, key) => {
    console.error('SWR Error:', error, 'Key:', key);
    // You can add global error handling here
  },
  onSuccess: (data, key, config) => {
    // Global success handler if needed
    console.log('SWR Success:', key);
  }
};

// SWR Provider Component
export function SWRProvider({ children }) {
  return (
    <SWRConfig value={swrConfig}>
      {children}
    </SWRConfig>
  );
}