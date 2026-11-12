/** Contrato comum das duas implementações do mapa (nativa e web). */
import type { StyleProp, ViewStyle } from 'react-native';

import type { Coordinates, Report } from '@/types';

export interface ReportsMapProps {
  reports: Report[];
  selectedId?: string | null;
  onSelect?: (report: Report | null) => void;
  /** Posição do usuário (ponto azul). */
  userLocation?: Coordinates | null;
  style?: StyleProp<ViewStyle>;
}

/** Métodos acessíveis via ref (ex.: botão "centralizar na minha posição"). */
export interface ReportsMapHandle {
  centerOn: (coords: Coordinates) => void;
}
