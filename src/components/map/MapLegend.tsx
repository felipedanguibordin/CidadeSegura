/** Legenda das cores dos pins (canto inferior do mapa). */
import { StyleSheet, Text, View } from 'react-native';

import { STATUS_INFO, STATUS_ORDER } from '@/constants/problemTypes';
import { colors, font, radius, shadow } from '@/constants/theme';

export function MapLegend() {
  return (
    <View style={styles.box} accessibilityLabel="Legenda: vermelho em aberto, amarelo em análise, verde resolvido">
      {STATUS_ORDER.map((status) => (
        <View key={status} style={styles.row}>
          <View style={[styles.dot, { backgroundColor: STATUS_INFO[status].color }]} />
          <Text style={styles.label}>{STATUS_INFO[status].label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    paddingVertical: 10,
    paddingHorizontal: 12,
    gap: 8,
    ...shadow.card,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 12, height: 12, borderRadius: 6 },
  label: { fontSize: font.size.sm, color: colors.text },
});
