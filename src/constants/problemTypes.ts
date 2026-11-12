import type { ComponentProps } from 'react';
import type { MaterialCommunityIcons } from '@expo/vector-icons';

import type { ProblemType, ReportStatus } from '@/types';
import { colors } from './theme';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export interface ProblemTypeInfo {
  id: ProblemType;
  /** Rótulo em duas linhas, como no design ("Buraco /\nPavimento"). */
  label: string;
  icon: IconName;
}

/** Categorias exibidas na etapa 1 do Novo Reporte (mesma ordem do design). */
export const PROBLEM_TYPES: ProblemTypeInfo[] = [
  { id: 'buraco', label: 'Buraco /\nPavimento', icon: 'traffic-cone' },
  { id: 'iluminacao', label: 'Iluminação\nPública', icon: 'lightbulb-on-outline' },
  { id: 'lixo', label: 'Lixo e\nEntulho', icon: 'trash-can-outline' },
  { id: 'vazamento', label: 'Vazamento\nde Água', icon: 'water' },
  { id: 'praca', label: 'Problemas\nem Praças', icon: 'tree' },
  { id: 'outros', label: 'Outros', icon: 'dots-horizontal' },
];

export function getProblemType(id: ProblemType): ProblemTypeInfo {
  return PROBLEM_TYPES.find((t) => t.id === id) ?? PROBLEM_TYPES[PROBLEM_TYPES.length - 1];
}

/** Rótulo do tipo em uma linha só (para listas e resumos). */
export function problemTypeLabel(id: ProblemType): string {
  return getProblemType(id).label.replace('\n', ' ');
}

export interface StatusInfo {
  label: string;
  color: string;
  background: string;
}

/** Cores e rótulos de cada status (pins do mapa, badges e legenda). */
export const STATUS_INFO: Record<ReportStatus, StatusInfo> = {
  aberto: { label: 'Em aberto', color: colors.danger, background: colors.dangerLight },
  analise: { label: 'Em análise', color: colors.warning, background: colors.warningLight },
  resolvido: { label: 'Resolvido', color: colors.success, background: colors.successLight },
};

/** Ordem do andamento de um reporte. */
export const STATUS_ORDER: ReportStatus[] = ['aberto', 'analise', 'resolvido'];
