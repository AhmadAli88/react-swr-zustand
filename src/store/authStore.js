import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { devtools } from 'zustand/middleware';

const useAuthStore = create(
  devtools(
    persist(
      (set, get) => ({
        // Auth State
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
        
        // Actions
        setLoading: (loading) => set({ isLoading: loading }),
        
        setError: (error) => set({ error }),
        
        clearError: () => set({ error: null }),
        
        updateUser: (userData) => {
          console.log('Auth Store - updateUser called with:', userData);
          
          const userDataForStorage = {
            user: userData.data,
            token: userData.data.access_token,
            role: userData.data.userRole
          };
          
          // Store in localStorage for compatibility
          localStorage.setItem('dummy_user', JSON.stringify(userDataForStorage));
          
          set({
            user: userData,
            token: userData.data.access_token,
            isAuthenticated: true,
            error: null
          });
          
          console.log('Auth Store - Updated state and localStorage');
        },
        
        clearUser: () => {
          console.log('Auth Store - clearUser called');
          localStorage.removeItem('dummy_user');
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            error: null
          });
          console.log('Auth Store - User cleared');
        },
        
        // Initialize from localStorage if available
        initializeAuth: () => {
          const storedUser = localStorage.getItem('dummy_user');
          if (storedUser) {
            try {
              const userData = JSON.parse(storedUser);
              if (userData.token) {
                set({
                  user: { data: userData.user },
                  token: userData.token,
                  isAuthenticated: true
                });
                console.log('Auth Store - Initialized from localStorage');
              }
            } catch (error) {
              console.error('Auth Store - Error initializing from localStorage:', error);
              localStorage.removeItem('dummy_user');
            }
          }
        },
        
        // Get user role helper
        getUserRole: () => {
          const state = get();
          return state.user?.data?.userRole || null;
        },
        
        // Check if user has required role
        hasRole: (requiredRole) => {
          const state = get();
          const userRole = state.user?.data?.userRole?.toLowerCase();
          const required = requiredRole?.toLowerCase();
          
          const roleHierarchy = {
            'superadmin': 4,
            'admin': 3,
            'manager': 2,
            'user': 1
          };
          
          const userLevel = roleHierarchy[userRole] || 0;
          const requiredLevel = roleHierarchy[required] || 0;
          
          return userLevel >= requiredLevel;
        }
      }),
      {
        name: 'auth-storage',
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          user: state.user,
          token: state.token,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    ),
    {
      name: 'auth-store',
    }
  )
);

export default useAuthStore;