/** Estado global de autenticação (Zustand). */
import { create } from 'zustand';

import { authService } from '@/services';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  /** true depois de verificar se havia sessão salva (evita "piscar" a tela de login). */
  ready: boolean;
  restoreSession: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  ready: false,

  async restoreSession() {
    try {
      const user = await authService.getSession();
      set({ user, ready: true });
    } catch {
      set({ user: null, ready: true });
    }
  },

  async login(email, password) {
    set({ user: await authService.login(email, password) });
  },

  async loginWithGoogle() {
    set({ user: await authService.loginWithGoogle() });
  },

  async register(name, email, password) {
    set({ user: await authService.register(name, email, password) });
  },

  async logout() {
    await authService.logout();
    set({ user: null });
  },
}));
