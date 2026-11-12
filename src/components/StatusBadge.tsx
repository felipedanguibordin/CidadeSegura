/** Etiqueta colorida do status ("Em aberto", "Em análise", "Resolvido"). */
import { StyleSheet, Text, View } from 'react-native';

import { STATUS_INFO } from '@/constants/problemTypes';
import { font, radius } from '@/constants/theme';
import type { ReportStatus } from '@/types';

interface StatusBadgeProps {
  status: ReportStatus;
  /** `solid` = fundo forte e texto branco (sobre fotos, como no design). */
  variant?: 'soft' | 'solid';
}

export function StatusBadge({ status, variant = 'soft' }: StatusBadgeProps) {
  const info = STATUS_INFO[status];
  const solid = variant === 'solid';
  return (
    <View style={[styles.badge, { backgroundColor: solid ? info.color : info.background }]}>
      <Text style={[styles.text, { color: solid ? '#FFFFFF' : info.color }]}>{info.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  text: { fontSize: font.size.xs, fontWeight: font.weight.bold },
});
