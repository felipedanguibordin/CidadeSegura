/** Notificações mockadas (AsyncStorage). */
import type { AppNotification } from '@/types';
import type { NotificationService } from '../types';
import { KEYS, ensureSeeded, readJSON, writeJSON } from './db';

const readAll = () => readJSON<AppNotification[]>(KEYS.notifications, []);

export const mockNotificationService: NotificationService = {
  async list(userId) {
    await ensureSeeded();
    const all = await readAll();
    return all
      .filter((n) => n.userId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  async markAsRead(id) {
    const all = await readAll();
    await writeJSON(KEYS.notifications, all.map((n) => (n.id === id ? { ...n, read: true } : n)));
  },

  async clearAll(userId) {
    const all = await readAll();
    await writeJSON(KEYS.notifications, all.filter((n) => n.userId !== userId));
  },
};
