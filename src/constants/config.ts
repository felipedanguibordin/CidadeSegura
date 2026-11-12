/**
 * Configurações gerais do app.
 *
 * `USE_MOCK_API = true` faz os serviços usarem dados locais (AsyncStorage).
 * Quando a API real existir, basta:
 *   1. definir EXPO_PUBLIC_API_URL no arquivo .env;
 *   2. implementar os métodos em src/services/http/*;
 *   3. trocar USE_MOCK_API para false.
 */
export const USE_MOCK_API = true;

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.cidadesegura.example';

/** Latência simulada das chamadas mockadas (ms), para os loaders aparecerem. */
export const MOCK_LATENCY_MS = 350;

/** Centro padrão do mapa (Centro de Curitiba, onde fica a Rua das Flores). */
export const DEFAULT_REGION = {
  latitude: -25.4318,
  longitude: -49.2713,
  latitudeDelta: 0.03,
  longitudeDelta: 0.03,
};

/** Conta de demonstração já cadastrada nos dados mockados. */
export const DEMO_ACCOUNT = {
  email: 'gustavo@email.com',
  password: '123456',
};

export const APP_VERSION = '1.0.0';
