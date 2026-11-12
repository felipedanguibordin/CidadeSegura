/**
 * Design tokens do app (cores, espaçamentos, raios, tipografia).
 * Centralizar aqui garante que todas as telas sigam o mesmo visual do design.
 */

export const colors = {
  // Azuis da marca
  primary: '#0066FF',
  primaryDark: '#0052CC',
  primaryLight: '#E8F0FF',
  navy: '#1E3A8A',
  /** Azul bem escuro usado nos cabeçalhos (Detalhes, Notificações, Perfil). */
  navyDark: '#14214B',
  navyDeep: '#0B1A3A',

  // Neutros
  white: '#FFFFFF',
  background: '#FFFFFF',
  /** Fundo dos cards de atalho / áreas secundárias. */
  surface: '#F2F5FA',
  surfaceAlt: '#F7F9FC',
  border: '#E3E8EF',
  text: '#111827',
  textSecondary: '#4B5563',
  muted: '#9CA3AF',

  // Status
  danger: '#E53935',
  dangerLight: '#FDECEC',
  warning: '#F5A623',
  warningLight: '#FFF4E0',
  success: '#22A559',
  successLight: '#E6F6EC',

  overlay: 'rgba(8, 18, 45, 0.55)',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 20,
  pill: 999,
} as const;

export const font = {
  size: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 26,
    display: 34,
  },
  weight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    heavy: '800',
  },
} as const;

/** Sombra leve padrão para cards (iOS + Android + web). */
export const shadow = {
  card: {
    shadowColor: '#0B1A3A',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
} as const;
