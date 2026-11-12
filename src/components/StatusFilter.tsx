/** Chips de filtro por status (Todos / Em aberto / Em análise / Resolvido). */
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { STATUS_INFO, STATUS_ORDER } from '@/constants/problemTypes';
import { colors, font, radius } from '@/constants/theme';
import type { ReportStatus } from '@/types';

export type StatusFilterValue = ReportStatus | 'todos';

interface StatusFilterProps {
  value: StatusFilterValue;
  onChange: (value: StatusFilterValue) => void;
  /** Quantidade por status, exibida ao lado do rótulo. */
  counts?: Partial<Record<StatusFilterValue, number>>;
}

const OPTIONS: StatusFilterValue[] = ['todos', ...STATUS_ORDER];

export function StatusFilter({ value, onChange, counts }: StatusFilterProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {OPTIONS.map((opt) => {
        const active = opt === value;
        const label = opt === 'todos' ? 'Todos' : STATUS_INFO[opt].label;
        const count = counts?.[opt];
        return (
          <Pressable
            key={opt}
            onPress={() => onChange(opt)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            style={[styles.chip, active && styles.chipActive]}
          >
            {opt !== 'todos' && <View style={[styles.dot, { backgroundColor: STATUS_INFO[opt].color }]} />}
            <Text style={[styles.text, active && styles.textActive]}>
              {label}
              {count !== undefined ? ` (${count})` : ''}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: 8, paddingHorizontal: 16 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  dot: { width: 8, height: 8, borderRadius: 4 },
  text: { fontSize: font.size.sm, color: colors.text, fontWeight: font.weight.medium },
  textActive: { color: colors.white },
});
