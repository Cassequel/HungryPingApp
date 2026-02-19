import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { UserProfile } from '../types/models';
import { MOCK_USER } from '../utils/mockData';

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (usernameOrEmail: string, password: string) => Promise<void>;
  register: (data: {
    displayName: string;
    username: string;
    email: string;
    password: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  loadStoredAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (usernameOrEmail, password) => {
    await new Promise((r) => setTimeout(r, 800));
    if (!usernameOrEmail.trim() || !password.trim()) {
      throw new Error('Please fill in all fields.');
    }
    const isEmail = usernameOrEmail.includes('@');
    const user: UserProfile = {
      ...MOCK_USER,
      username: isEmail ? 'aiden' : usernameOrEmail.toLowerCase(),
      displayName: isEmail ? 'Aiden' : usernameOrEmail,
    };
    await SecureStore.setItemAsync('auth_token', 'mock_token');
    await SecureStore.setItemAsync('user_data', JSON.stringify(user));
    set({ user, isAuthenticated: true });
  },

  register: async (data) => {
    await new Promise((r) => setTimeout(r, 1000));
    const user: UserProfile = {
      id: `user-${Date.now()}`,
      username: data.username.toLowerCase(),
      displayName: data.displayName,
      email: data.email,
      stats: { pingsSent: 0, friendCount: 0, daysSinceJoined: 0 },
    };
    await SecureStore.setItemAsync('auth_token', 'mock_token');
    await SecureStore.setItemAsync('user_data', JSON.stringify(user));
    set({ user, isAuthenticated: true });
  },

  logout: async () => {
    await SecureStore.deleteItemAsync('auth_token');
    await SecureStore.deleteItemAsync('user_data');
    set({ user: null, isAuthenticated: false });
  },

  loadStoredAuth: async () => {
    try {
      const token = await SecureStore.getItemAsync('auth_token');
      const raw = await SecureStore.getItemAsync('user_data');
      if (token && raw) {
        set({ user: JSON.parse(raw), isAuthenticated: true, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },
}));
