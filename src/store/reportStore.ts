/** Estado global dos reportes (Zustand). */
import { create } from 'zustand';

import { reportService } from '@/services';
import type { NewReportInput, Report } from '@/types';
import { useNotificationStore } from './notificationStore';

interface ReportState {
  reports: Report[];
  loading: boolean;
  /** Carrega todos os reportes (mapa, home e "Meus Reportes" filtram daqui). */
  load: () => Promise<void>;
  create: (userId: string, input: NewReportInput) => Promise<Report>;
  /** Demonstração: simula a prefeitura avançando o andamento do reporte. */
  advanceStatus: (id: string, userId: string) => Promise<void>;
}

export const useReportStore = create<ReportState>((set, get) => ({
  reports: [],
  loading: false,

  async load() {
    set({ loading: true });
    try {
      set({ reports: await reportService.list() });
    } finally {
      set({ loading: false });
    }
  },

  async create(userId, input) {
    const report = await reportService.create(userId, input);
    set({ reports: [report, ...get().reports] });
    // O "backend" gera uma notificação: recarrega a lista do sino.
    await useNotificationStore.getState().load(userId);
    return report;
  },

  async advanceStatus(id, userId) {
    const updated = await reportService.advanceStatus(id);
    set({ reports: get().reports.map((r) => (r.id === id ? updated : r)) });
    await useNotificationStore.getState().load(userId);
  },
}));

/** Reportes de um usuário específico. */
export const selectUserReports = (reports: Report[], userId?: string) =>
  reports.filter((r) => r.userId === userId);
