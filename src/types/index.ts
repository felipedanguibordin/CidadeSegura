/**
 * Tipos de domínio do CidadeSegura.
 * Estes mesmos contratos devem ser respeitados pela futura API real,
 * assim a troca do backend mockado não exige mudanças nas telas.
 */

/** Status possíveis de um reporte (ordem = ordem do andamento). */
export type ReportStatus = 'aberto' | 'analise' | 'resolvido';

/** Categorias de problema exibidas na etapa "Tipo" do Novo Reporte. */
export type ProblemType =
  | 'buraco'
  | 'iluminacao'
  | 'lixo'
  | 'vazamento'
  | 'praca'
  | 'outros';

/** Coordenadas geográficas simples. */
export interface Coordinates {
  latitude: number;
  longitude: number;
}

/**
 * Foto de um reporte.
 * - `local`: imagem empacotada no app (usada nos dados mockados);
 * - `uri`: imagem escolhida pelo usuário (câmera/galeria) ou vinda da API.
 */
export type ReportPhoto =
  | { kind: 'local'; key: LocalPhotoKey }
  | { kind: 'uri'; uri: string };

export type LocalPhotoKey = 'buraco' | 'asfalto' | 'iluminacao' | 'lixo' | 'praca';

/** Um evento da timeline de andamento. */
export interface StatusEvent {
  status: ReportStatus;
  /** Data ISO 8601. */
  date: string;
  note?: string;
}

/** Reporte de problema urbano. */
export interface Report {
  id: string;
  userId: string;
  type: ProblemType;
  title: string;
  description: string;
  address: string;
  coordinates: Coordinates;
  photo?: ReportPhoto;
  status: ReportStatus;
  /** Datas ISO 8601. */
  createdAt: string;
  updatedAt: string;
  history: StatusEvent[];
}

/** Dados necessários para criar um reporte (o resto é gerado pelo "backend"). */
export type NewReportInput = Pick<
  Report,
  'type' | 'title' | 'description' | 'address' | 'coordinates' | 'photo'
>;

/** Usuário autenticado. */
export interface User {
  id: string;
  name: string;
  email: string;
  provider: 'email' | 'google';
}

export type NotificationKind = 'update' | 'resolved' | 'welcome' | 'created';

export interface AppNotification {
  id: string;
  userId: string;
  kind: NotificationKind;
  title: string;
  message: string;
  /** Data ISO 8601. */
  createdAt: string;
  read: boolean;
  /** Reporte relacionado (abre os detalhes ao tocar). */
  reportId?: string;
}
