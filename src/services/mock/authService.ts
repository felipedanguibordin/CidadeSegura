/** Autenticação mockada: usuários salvos no AsyncStorage. */
import type { User } from '@/types';
import { DEMO_USER_ID, type StoredUser } from '@/data/mock';
import { createId } from '@/utils/id';
import { type AuthService, ServiceError } from '../types';
import { KEYS, delay, ensureSeeded, readJSON, writeJSON } from './db';

/** Remove a senha antes de devolver o usuário para o app. */
const toUser = ({ password: _password, ...user }: StoredUser): User => user;

export const mockAuthService: AuthService = {
  async getSession() {
    await ensureSeeded();
    return readJSON<User | null>(KEYS.session, null);
  },

  async login(email, password) {
    await ensureSeeded();
    await delay();
    const users = await readJSON<StoredUser[]>(KEYS.users, []);
    const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!found || found.password !== password) {
      throw new ServiceError('E-mail ou senha incorretos.');
    }
    const user = toUser(found);
    await writeJSON(KEYS.session, user);
    return user;
  },

  async loginWithGoogle() {
    // Mock: simula o retorno do Google com a conta de demonstração.
    // Na versão real, usar expo-auth-session / Google Sign-In e enviar o token à API.
    await ensureSeeded();
    await delay(600);
    const users = await readJSON<StoredUser[]>(KEYS.users, []);
    const demo = users.find((u) => u.id === DEMO_USER_ID) ?? users[0];
    const user: User = { ...toUser(demo), provider: 'google' };
    await writeJSON(KEYS.session, user);
    return user;
  },

  async register(name, email, password) {
    await ensureSeeded();
    await delay();
    const users = await readJSON<StoredUser[]>(KEYS.users, []);
    const normalized = email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalized)) {
      throw new ServiceError('Já existe uma conta com este e-mail.');
    }
    const stored: StoredUser = { id: createId('u-'), name: name.trim(), email: normalized, password, provider: 'email' };
    await writeJSON(KEYS.users, [...users, stored]);

    // Notificação de boas-vindas para a conta nova.
    const notifications = await readJSON<unknown[]>(KEYS.notifications, []);
    await writeJSON(KEYS.notifications, [
      {
        id: createId('n-'),
        userId: stored.id,
        kind: 'welcome',
        title: 'Bem-vindo(a)!',
        message: 'Obrigado por usar o CidadeSegura!',
        createdAt: new Date().toISOString(),
        read: false,
      },
      ...notifications,
    ]);

    const user = toUser(stored);
    await writeJSON(KEYS.session, user);
    return user;
  },

  async logout() {
    await writeJSON(KEYS.session, null);
  },
};
