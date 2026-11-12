/** Estado global das notificações do usuário logado (Zustand). */
import { create } from 'zustand';

import { notificationService } from '@/services';
import type { AppNotification } from '@/types';

interface NotificationState {
  items: AppNotification[];
  loading: boolean;
  load: (userId: string) => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  clearAll: (userId: string) => Promise<void>;
  reset: () => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  items: [],
  loading: false,

  async load(userId) {
    set({ loading: true });
    try {
      set({ items: await notificationService.list(userId) });
    } finally {
      set({ loading: false });
    }
  },

  async markAsRead(id) {
    // Atualização otimista: a UI muda na hora, o "backend" em seguida.
    set({ items: get().items.map((n) => (n.id === id ? { ...n, read: true } : n)) });
    await notificationService.markAsRead(id);
  },

  async clearAll(userId) {
    set({ items: [] });
    await notificationService.clearAll(userId);
  },

  reset: () => set({ items: [] }),
}));

/** Quantidade de não lidas (badge do sino na Home). */
export const useUnreadCount = () =>
  useNotificationStore((s) => s.items.filter((n) => !n.read).length);
