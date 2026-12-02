// ============================================
// AUTH STORE — Zustand + persist + SecureStore
// ============================================
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import type { AuthResponse, AuthUser, LoginCredentials, RegisterData } from '../types';
import {
  saveTokens,
  clearTokens,
  getAccessToken,
  getRefreshToken,
} from '../services/tokenService';
import * as authService from '../services/authService';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  hasHydrated: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  refreshTokens: () => Promise<void>;
  initialize: () => Promise<void>;
  setHasHydrated: (value: boolean) => void;
  clearError: () => void;
}

function toUser(response: AuthResponse): AuthUser {
  return {
    id: response.id,
    username: response.username,
    email: response.email,
    firstName: response.firstName,
    lastName: response.lastName,
    image: response.image,
  };
}

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? 'No se pudo completar la solicitud.';
  }
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      hasHydrated: false,
      error: null,

      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authService.login(credentials);
          await saveTokens({
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
          });
          set({ user: toUser(response), isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ error: getErrorMessage(error), isLoading: false });
          throw error;
        }
      },

      // DummyJSON permite simular POST /users/add, pero no crea credenciales utilizables.
      register: async (data) => {
        set({ isLoading: true, error: null });
        try {
          await authService.register(data);
          set({ isLoading: false });
        } catch (error) {
          set({ error: getErrorMessage(error), isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        await clearTokens();
        set({ user: null, isAuthenticated: false, isLoading: false, error: null });
      },

      refreshTokens: async () => {
        const refreshToken = await getRefreshToken();
        if (!refreshToken) {
          await get().logout();
          throw new Error('La sesión expiró. Inicia sesión nuevamente.');
        }

        try {
          const tokens = await authService.refreshTokens(refreshToken);
          await saveTokens(tokens);
        } catch (error) {
          await get().logout();
          throw error;
        }
      },

      // Se ejecuta después de rehidratar user/isAuthenticated desde AsyncStorage.
      // Los tokens nunca se leen de AsyncStorage: siempre vienen de SecureStore.
      initialize: async () => {
        const accessToken = await getAccessToken();
        if (!accessToken) {
          await get().logout();
          return;
        }

        try {
          const profile = await authService.getProfile();
          set({ user: toUser(profile), isAuthenticated: true });
        } catch {
          await get().logout();
        }
      },

      setHasHydrated: (value) => set({ hasHydrated: value }),
      clearError: () => set({ error: null }),
    }),
    {
      name: 'bruma-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // Solo se persiste información no secreta. Los JWT quedan en SecureStore.
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          void state.initialize().finally(() => state.setHasHydrated(true));
        }
      },
    },
  ),
);
