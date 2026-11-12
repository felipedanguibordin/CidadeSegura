/** Reportes mockados: leitura/escrita no AsyncStorage + notificações automáticas. */
import type { AppNotification, Report, ReportStatus } from '@/types';
import { STATUS_ORDER } from '@/constants/problemTypes';
import { createId } from '@/utils/id';
import { type ReportService, ServiceError } from '../types';
import { KEYS, delay, ensureSeeded, readJSON, writeJSON } from './db';

const sortByRecent = (a: Report, b: Report) => b.createdAt.localeCompare(a.createdAt);

/** Texto da notificação gerada quando o status muda. */
function notificationFor(report: Report, status: ReportStatus): AppNotification {
  const resolved = status === 'resolvido';
  return {
    id: createId('n-'),
    userId: report.userId,
    kind: resolved ? 'resolved' : 'update',
    title: resolved ? 'Seu report foi resolvido!' : 'Seu report foi atualizado!',
    message: resolved
      ? `"${report.title}" foi solucionado. Obrigado por colaborar!`
      : 'O problema está em análise pela equipe responsável.',
    createdAt: new Date().toISOString(),
    read: false,
    reportId: report.id,
  };
}

async function pushNotification(n: AppNotification) {
  const list = await readJSON<AppNotification[]>(KEYS.notifications, []);
  await writeJSON(KEYS.notifications, [n, ...list]);
}

export const mockReportService: ReportService = {
  async list() {
    await ensureSeeded();
    await delay();
    const reports = await readJSON<Report[]>(KEYS.reports, []);
    return [...reports].sort(sortByRecent);
  },

  async getById(id) {
    await ensureSeeded();
    const reports = await readJSON<Report[]>(KEYS.reports, []);
    return reports.find((r) => r.id === id) ?? null;
  },

  async create(userId, input) {
    await ensureSeeded();
    await delay(700);
    const now = new Date().toISOString();
    const report: Report = {
      ...input,
      id: createId('r-'),
      userId,
      status: 'aberto',
      createdAt: now,
      updatedAt: now,
      history: [{ status: 'aberto', date: now }],
    };
    const reports = await readJSON<Report[]>(KEYS.reports, []);
    await writeJSON(KEYS.reports, [report, ...reports]);
    await pushNotification({
      id: createId('n-'),
      userId,
      kind: 'created',
      title: 'Reporte registrado!',
      message: `Recebemos "${report.title}". Você será avisado a cada atualização.`,
      createdAt: now,
      read: false,
      reportId: report.id,
    });
    return report;
  },

  async advanceStatus(id) {
    await delay();
    const reports = await readJSON<Report[]>(KEYS.reports, []);
    const current = reports.find((r) => r.id === id);
    if (!current) throw new ServiceError('Reporte não encontrado.');

    const nextIndex = STATUS_ORDER.indexOf(current.status) + 1;
    if (nextIndex >= STATUS_ORDER.length) return current; // já resolvido

    const status = STATUS_ORDER[nextIndex];
    const now = new Date().toISOString();
    const updated: Report = {
      ...current,
      status,
      updatedAt: now,
      history: [...current.history, { status, date: now }],
    };
    await writeJSON(KEYS.reports, reports.map((r) => (r.id === id ? updated : r)));
    await pushNotification(notificationFor(updated, status));
    return updated;
  },
};
