/**
 * "Banco de dados" local do mock, em cima do AsyncStorage.
 * Cada coleção é um array JSON salvo em uma chave.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

import { MOCK_LATENCY_MS } from '@/constants/config';
import { buildSeedNotifications, buildSeedReports, buildSeedUsers } from '@/data/mock';

export const KEYS = {
  seeded: '@cidadesegura/seeded-v1',
  users: '@cidadesegura/users',
  reports: '@cidadesegura/reports',
  notifications: '@cidadesegura/notifications',
  session: '@cidadesegura/session',
} as const;

export async function readJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export async function writeJSON<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

/** Simula a latência de rede para o comportamento ficar próximo de uma API. */
export const delay = (ms = MOCK_LATENCY_MS) => new Promise((resolve) => setTimeout(resolve, ms));

let seeding: Promise<void> | null = null;

/** Grava os dados iniciais apenas na primeira execução do app. */
export function ensureSeeded(): Promise<void> {
  seeding ??= (async () => {
    if (await AsyncStorage.getItem(KEYS.seeded)) return;
    await writeJSON(KEYS.users, buildSeedUsers());
    await writeJSON(KEYS.reports, buildSeedReports());
    await writeJSON(KEYS.notifications, buildSeedNotifications());
    await AsyncStorage.setItem(KEYS.seeded, new Date().toISOString());
  })();
  return seeding;
}

/** Apaga tudo e recria o seed (opção "Restaurar dados de demonstração"). */
export async function resetDatabase(): Promise<void> {
  await AsyncStorage.multiRemove(Object.values(KEYS));
  seeding = null;
  await ensureSeeded();
}
