import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { mutate } from 'swr';
import { authApi } from '@/api/authApi';
import useAuthStore from '@/store/authStore';
import { PATH } from '../../config';

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { updateUser, setLoading, setError: setAuthError } = useAuthStore();

  const login = async (credentials) => {
    try {
      setIsLoading(true);
      setAuthError(null);
      setError(null);
      
      console.log('Attempting login...');
      const response = await authApi.login(credentials);
      console.log('Login response:', response);

      updateUser(response);
      toast.success('Login successful!');
      
      // Clear any cached data and refresh
      mutate(() => true, undefined, { revalidate: false });
      
      // Small delay to ensure state is updated
      setTimeout(() => {
        // Redirect based on role
        const userRole = response.data.userRole?.toLowerCase();
        console.log('Redirecting user with role:', userRole);
        
        switch (userRole) {
          case 'admin':
          case 'superadmin':
            console.log('Redirecting to admin dashboard');
            navigate(PATH.ADMIN_DASHBOARD);
            break;
          case 'user':
            console.log('Redirecting to user dashboard');
            navigate(PATH.USER_DASHBOARD);
            break;
          case 'manager':
            console.log('Redirecting to manager dashboard');  
            navigate(PATH.MANAGER_DASHBOARD);
            break;
          default:
            console.log('Redirecting to default dashboard');
            navigate(PATH.DASHBOARD);
        }
      }, 500);
      
      return response;
    } catch (err) {
      console.error('Login error:', err);
      const errorMessage = err?.response?.data?.message || 'Login failed. Please try again.';
      setError(errorMessage);
      setAuthError(errorMessage);
      toast.error(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    login,
    isLoading,
    error
  };
};

export const useLogout = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { clearUser } = useAuthStore();

  const logout = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      try {
        await authApi.logout();
      } catch (err) {
        // Even if logout API fails, clear local state
        console.warn('Logout API failed, but continuing with local cleanup:', err);
      }
      
      // Clear all SWR cache
      mutate(() => true, undefined, { revalidate: false });
      
      clearUser();
      toast.success('Logged out successfully');
      navigate(PATH.SIGN_IN);
    } catch (err) {
      console.error('Logout error:', err);
      // Still clear local state even if API fails
      clearUser();
      mutate(() => true, undefined, { revalidate: false });
      navigate(PATH.SIGN_IN);
      setError('Logout failed, but you have been signed out locally');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    logout,
    isLoading,
    error
  };
};

export const useRegister = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const register = async (userData) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await authApi.register(userData);
      toast.success('Registration successful! Please login.');
      navigate(PATH.SIGN_IN);
      return response;
    } catch (err) {
      console.error('Registration error:', err);
      const errorMessage = err?.response?.data?.message || 'Registration failed. Please try again.';
      setError(errorMessage);
      toast.error(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    register,
    isLoading,
    error
  };
};