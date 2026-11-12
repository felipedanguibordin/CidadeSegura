/**
 * Contorno "neon" de prédios na base da tela de abertura (como no design).
 * Feito só com bordas de Views, sem imagem.
 */
import { StyleSheet, View } from 'react-native';

import { colors } from '@/constants/theme';

/** [altura, largura, tem antena?] de cada prédio, da esquerda para a direita. */
const BUILDINGS: [number, number, boolean][] = [
  [26, 18, false], [44, 14, false], [34, 22, true], [58, 16, false], [30, 20, false],
  [48, 12, true], [70, 18, false], [38, 22, false], [52, 14, false], [28, 18, false],
  [64, 20, true], [42, 14, false], [56, 18, false], [32, 22, false], [46, 14, true],
  [60, 16, false], [36, 20, false], [50, 12, false], [28, 18, false], [40, 16, true],
];

export function Skyline({ color = colors.primary }: { color?: string }) {
  return (
    <View style={styles.row} pointerEvents="none">
      {BUILDINGS.map(([h, w, antenna], i) => (
        <View key={i} style={{ alignItems: 'center' }}>
          {antenna && <View style={[styles.antenna, { backgroundColor: color }]} />}
          <View style={[styles.building, { height: h, width: w, borderColor: color }]}>
            {/* Janelinhas */}
            {h > 40 && <View style={[styles.window, { borderColor: color }]} />}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 3,
    opacity: 0.9,
    // Brilho "neon" (efeito aparece no iOS e na web)
    shadowColor: colors.primary,
    shadowOpacity: 0.9,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 0 },
  },
  building: { borderWidth: 1.5, borderBottomWidth: 0, alignItems: 'center', paddingTop: 8 },
  antenna: { width: 1.5, height: 10 },
  window: { width: 5, height: 7, borderWidth: 1 },
});
