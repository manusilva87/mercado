import { create } from 'zustand';
import type { AuthState, User, Tenant } from '../types';

const initialState: AuthState = {
  user: null,
  tenant: null,
  isAuthenticated: false,
  isLoading: true,
};

interface AuthStore extends AuthState {
  setUser: (user: User | null) => void;
  setTenant: (tenant: Tenant | null) => void;
  login: (user: User, tenant: Tenant | null) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  ...initialState,
  
  setUser: (user) => set({ user }),
  
  setTenant: (tenant) => set({ tenant }),
  
  login: (user, tenant) => set({ 
    user, 
    tenant, 
    isAuthenticated: true,
    isLoading: false 
  }),
  
  logout: () => set({ 
    user: null, 
    tenant: null, 
    isAuthenticated: false,
    isLoading: false 
  }),
  
  setLoading: (isLoading) => set({ isLoading }),
}));
