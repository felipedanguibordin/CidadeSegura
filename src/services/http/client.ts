/**
 * Cliente HTTP para a futura API real.
 * Ainda NÃO é usado (USE_MOCK_API = true em src/constants/config.ts),
 * mas já deixa pronto o padrão de chamada: base URL, JSON e token.
 */
import { API_BASE_URL } from '@/constants/config';
import { ServiceError } from '../types';

let authToken: string | null = null;

/** Guardar o token JWT devolvido pelo login da API. */
export function setAuthToken(token: string | null) {
  authToken = token;
}

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...init.headers,
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new ServiceError((body as { message?: string }).message ?? 'Falha na comunicação com o servidor.');
  }
  return (response.status === 204 ? undefined : await response.json()) as T;
}
