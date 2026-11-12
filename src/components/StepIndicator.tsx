/** Indicador de etapas do Novo Reporte (Tipo → Detalhes → Confirmação). */
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, font } from '@/constants/theme';

interface StepIndicatorProps {
  steps: string[];
  /** Índice da etapa atual (0 = primeira). */
  current: number;
}

export function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <View style={styles.container} accessibilityLabel={`Etapa ${current + 1} de ${steps.length}: ${steps[current]}`}>
      {/* Linha de fundo + parte já percorrida */}
      <View style={styles.trackWrap} pointerEvents="none">
        <View style={styles.track} />
        <View style={[styles.track, styles.trackDone, { width: `${(current / (steps.length - 1)) * 100}%` }]} />
      </View>

      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <View key={label} style={styles.step}>
            <View style={[styles.dot, (done || active) && styles.dotActive]}>
              {done ? (
                <Ionicons name="checkmark" size={12} color={colors.white} />
              ) : (
                <View style={[styles.inner, active && styles.innerActive]} />
              )}
            </View>
            <Text style={[styles.label, (done || active) && styles.labelActive]}>{label}</Text>
          </View>
        );
      })}
    </View>
  );
}

const DOT = 22;

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 8 },
  // A linha vai do centro do primeiro ao centro do último ponto.
  trackWrap: { position: 'absolute', top: DOT / 2 - 1, left: 8 + 35, right: 8 + 35 },
  track: { position: 'absolute', height: 2, left: 0, right: 0, backgroundColor: '#DDE2EA' },
  trackDone: { right: undefined, backgroundColor: colors.primary },
  step: { width: 70, alignItems: 'center', gap: 6 },
  dot: {
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
    backgroundColor: '#DDE2EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotActive: { backgroundColor: colors.primary },
  inner: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.white },
  innerActive: { backgroundColor: colors.white },
  label: { fontSize: font.size.sm, color: colors.textSecondary },
  labelActive: { color: colors.primary, fontWeight: font.weight.semibold },
});
