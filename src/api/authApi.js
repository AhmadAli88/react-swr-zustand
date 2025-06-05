import apiClient from './client';

export const authApi = {
  login: async (credentials) => {
    const response = await apiClient.post('/login', credentials);
    return response.data;
  },
  
  register: async (userData) => {
    const response = await apiClient.post('/register', userData);
    return response.data;
  },
  
  logout: async () => {
    const response = await apiClient.post('/logout');
    return response.data;
  },
  
  getProfile: async () => {
    const response = await apiClient.get('/profile');
    return response.data;
  },
  
  updateProfile: async (userData) => {
    const response = await apiClient.put('/profile', userData);
    return response.data;
  },
  
  refreshToken: async () => {
    const response = await apiClient.post('/refresh-token');
    return response.data;
  }
};
