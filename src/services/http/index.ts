/**
 * Implementação HTTP dos serviços (esqueleto para a API futura).
 * As rotas abaixo são uma sugestão de contrato REST; ajuste quando o
 * backend for definido. Basta trocar USE_MOCK_API para false para usá-las.
 */
import type { AppNotification, Report, User } from '@/types';
import type { AuthService, NotificationService, ReportService } from '../types';
import { request, setAuthToken } from './client';

interface AuthResponse {
  token: string;
  user: User;
}

export const httpAuthService: AuthService = {
  getSession: () => request<User | null>('/auth/me').catch(() => null),
  async login(email, password) {
    const res = await request<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    setAuthToken(res.token);
    return res.user;
  },
  async loginWithGoogle() {
    // TODO: obter o idToken via expo-auth-session e enviar para /auth/google.
    throw new Error('Login com Google ainda não integrado à API.');
  },
  async register(name, email, password) {
    const res = await request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    setAuthToken(res.token);
    return res.user;
  },
  async logout() {
    setAuthToken(null);
  },
};

export const httpReportService: ReportService = {
  list: () => request<Report[]>('/reports'),
  getById: (id) => request<Report | null>(`/reports/${id}`),
  // Obs.: com foto real, enviar como multipart/form-data.
  create: (_userId, input) => request<Report>('/reports', { method: 'POST', body: JSON.stringify(input) }),
  advanceStatus: (id) => request<Report>(`/reports/${id}/advance`, { method: 'POST' }),
};

export const httpNotificationService: NotificationService = {
  list: () => request<AppNotification[]>('/notifications'),
  markAsRead: (id) => request<void>(`/notifications/${id}/read`, { method: 'POST' }),
  clearAll: () => request<void>('/notifications', { method: 'DELETE' }),
};
