/**
 * Dados mockados iniciais ("seed").
 * São gravados no AsyncStorage na primeira execução e, a partir daí,
 * o app passa a ler/escrever no AsyncStorage como se fosse o banco da API.
 *
 * As datas são relativas ao momento do seed para os textos
 * "Há 1h", "Há 2 dias" etc. ficarem sempre coerentes.
 */
import type { AppNotification, Report, ReportStatus, StatusEvent, User } from '@/types';
import { DEMO_ACCOUNT } from '@/constants/config';
import { isoAgo } from '@/utils/date';

/** Usuário registrado no "banco" mockado (a senha só existe no mock!). */
export interface StoredUser extends User {
  password: string;
}

export const DEMO_USER_ID = 'u-gustavo';
const OTHER_USER_ID = 'u-comunidade';

export function buildSeedUsers(): StoredUser[] {
  return [
    {
      id: DEMO_USER_ID,
      name: 'Gustavo Pasqualin',
      email: DEMO_ACCOUNT.email,
      password: DEMO_ACCOUNT.password,
      provider: 'email',
    },
  ];
}

/**
 * Monta a timeline até o status atual.
 * `start` = minutos atrás em que o reporte foi criado; cada etapa seguinte
 * acontece `stepMinutes` depois da anterior.
 */
function history(status: ReportStatus, start: number, stepMinutes: number[]): StatusEvent[] {
  const order: ReportStatus[] = ['aberto', 'analise', 'resolvido'];
  const events: StatusEvent[] = [];
  let minutesAgo = start;
  for (let i = 0; i <= order.indexOf(status); i++) {
    if (i > 0) minutesAgo -= stepMinutes[i - 1] ?? 60;
    events.push({ status: order[i], date: isoAgo({ minutes: minutesAgo }) });
  }
  return events;
}

const DAY = 24 * 60;

/** Cria um reporte mockado já com createdAt/updatedAt coerentes com a timeline. */
function report(data: Omit<Report, 'createdAt' | 'updatedAt' | 'history'> & { start: number; steps?: number[] }): Report {
  const { start, steps = [], ...rest } = data;
  const h = history(rest.status, start, steps);
  return { ...rest, history: h, createdAt: h[0].date, updatedAt: h[h.length - 1].date };
}

export function buildSeedReports(): Report[] {
  return [
    report({
      id: 'r-001',
      userId: DEMO_USER_ID,
      type: 'buraco',
      title: 'Buraco na rua',
      description: 'Buraco grande na Rua das Flores, próximo ao nº 123.',
      address: 'Rua das Flores, 123 - Centro',
      coordinates: { latitude: -25.4321, longitude: -49.2702 },
      photo: { kind: 'local', key: 'buraco' },
      status: 'analise',
      start: 2 * DAY,
      steps: [50],
    }),
    report({
      id: 'r-002',
      userId: DEMO_USER_ID,
      type: 'iluminacao',
      title: 'Iluminação queimada',
      description: 'Poste com a lâmpada queimada há mais de uma semana. A rua fica muito escura à noite.',
      address: 'Rua Marechal Deodoro, 450 - Centro',
      coordinates: { latitude: -25.4338, longitude: -49.2668 },
      photo: { kind: 'local', key: 'iluminacao' },
      status: 'aberto',
      start: 5 * 60,
    }),
    report({
      id: 'r-003',
      userId: OTHER_USER_ID,
      type: 'lixo',
      title: 'Lixo acumulado na calçada',
      description: 'Sacos de lixo acumulados na esquina, atraindo animais e bloqueando a passagem.',
      address: 'Rua Riachuelo, 210 - São Francisco',
      coordinates: { latitude: -25.4268, longitude: -49.2712 },
      photo: { kind: 'local', key: 'lixo' },
      status: 'aberto',
      start: DAY + 120,
    }),
    report({
      id: 'r-004',
      userId: OTHER_USER_ID,
      type: 'vazamento',
      title: 'Vazamento de água',
      description: 'Água limpa escorrendo pelo asfalto há dois dias, provavelmente cano rompido.',
      address: 'Av. Sete de Setembro, 1500 - Rebouças',
      coordinates: { latitude: -25.4405, longitude: -49.2745 },
      status: 'analise',
      start: 3 * DAY,
      steps: [180],
    }),
    report({
      id: 'r-005',
      userId: DEMO_USER_ID,
      type: 'praca',
      title: 'Banco quebrado na praça',
      description: 'Banco da praça sem o assento e com entulho em volta. Risco para crianças.',
      address: 'Praça Tiradentes - Centro',
      coordinates: { latitude: -25.4291, longitude: -49.2716 },
      photo: { kind: 'local', key: 'praca' },
      status: 'resolvido',
      start: 6 * DAY,
      steps: [DAY, 3 * DAY],
    }),
    report({
      id: 'r-006',
      userId: OTHER_USER_ID,
      type: 'buraco',
      title: 'Asfalto afundado',
      description: 'Vários buracos com água parada no cruzamento. Carros desviando pela contramão.',
      address: 'Rua Comendador Araújo, 300 - Batel',
      coordinates: { latitude: -25.4362, longitude: -49.2795 },
      photo: { kind: 'local', key: 'asfalto' },
      status: 'resolvido',
      start: 10 * DAY,
      steps: [DAY, 4 * DAY],
    }),
    report({
      id: 'r-007',
      userId: OTHER_USER_ID,
      type: 'iluminacao',
      title: 'Poste apagado',
      description: 'Três postes seguidos apagados no trecho próximo ao ponto de ônibus.',
      address: 'Rua Visconde de Guarapuava, 2000 - Centro',
      coordinates: { latitude: -25.4445, longitude: -49.2655 },
      status: 'aberto',
      start: 30,
    }),
    report({
      id: 'r-008',
      userId: DEMO_USER_ID,
      type: 'lixo',
      title: 'Entulho em terreno baldio',
      description: 'Restos de obra descartados em terreno baldio, ocupando parte da calçada.',
      address: 'Rua Itupava, 800 - Alto da XV',
      coordinates: { latitude: -25.4218, longitude: -49.2585 },
      status: 'analise',
      start: 4 * DAY,
      steps: [2 * DAY],
    }),
  ];
}

export function buildSeedNotifications(): AppNotification[] {
  return [
    {
      id: 'n-001',
      userId: DEMO_USER_ID,
      kind: 'update',
      title: 'Seu report foi atualizado!',
      message: 'O problema está em análise pela equipe responsável.',
      createdAt: isoAgo({ hours: 1 }),
      read: false,
      reportId: 'r-001',
    },
    {
      id: 'n-002',
      userId: DEMO_USER_ID,
      kind: 'resolved',
      title: 'Seu report foi resolvido!',
      message: 'O banco da praça foi consertado. Obrigado por colaborar!',
      createdAt: isoAgo({ days: 2 }),
      read: false,
      reportId: 'r-005',
    },
    {
      id: 'n-003',
      userId: DEMO_USER_ID,
      kind: 'welcome',
      title: 'Bem-vindo(a)!',
      message: 'Obrigado por usar o CidadeSegura!',
      createdAt: isoAgo({ days: 3 }),
      read: true,
    },
  ];
}
