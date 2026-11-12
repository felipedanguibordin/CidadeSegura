/**
 * Contratos dos serviços de dados.
 * As telas e stores conhecem SOMENTE estas interfaces. Existem duas
 * implementações: `mock/` (AsyncStorage, usada hoje) e `http/` (API futura).
 */
import type { AppNotification, NewReportInput, Report, User } from '@/types';

export interface AuthService {
  /** Sessão salva (usuário continua logado ao reabrir o app). */
  getSession(): Promise<User | null>;
  login(email: string, password: string): Promise<User>;
  loginWithGoogle(): Promise<User>;
  register(name: string, email: string, password: string): Promise<User>;
  logout(): Promise<void>;
}

export interface ReportService {
  /** Todos os reportes da cidade (usado no mapa e na Home). */
  list(): Promise<Report[]>;
  getById(id: string): Promise<Report | null>;
  create(userId: string, input: NewReportInput): Promise<Report>;
  /**
   * Avança o status (aberto → análise → resolvido).
   * Na API real isso é feito pela prefeitura; no mock serve para demonstração.
   */
  advanceStatus(id: string): Promise<Report>;
}

export interface NotificationService {
  list(userId: string): Promise<AppNotification[]>;
  markAsRead(id: string): Promise<void>;
  clearAll(userId: string): Promise<void>;
}

/** Erro "de negócio" com mensagem pronta para mostrar ao usuário. */
export class ServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ServiceError';
  }
}
