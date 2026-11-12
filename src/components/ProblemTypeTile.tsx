/** Quadrado de seleção de categoria (etapa "Tipo" do Novo Reporte). */
import { Pressable, StyleSheet, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import type { ProblemTypeInfo } from '@/constants/problemTypes';
import { colors, font, radius } from '@/constants/theme';

interface ProblemTypeTileProps {
  type: ProblemTypeInfo;
  selected: boolean;
  onPress: () => void;
}

export function ProblemTypeTile({ type, selected, onPress }: ProblemTypeTileProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={type.label.replace('\n', ' ')}
      style={({ pressed }) => [styles.tile, selected && styles.selected, pressed && styles.pressed]}
    >
      <MaterialCommunityIcons name={type.icon} size={30} color={selected ? colors.primary : colors.navy} />
      <Text style={styles.label}>{type.label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    aspectRatio: 1,
    maxHeight: 110,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.surface,
    padding: 6,
  },
  selected: { backgroundColor: colors.primaryLight, borderColor: colors.primary },
  pressed: { opacity: 0.8 },
  label: { fontSize: font.size.sm - 1, textAlign: 'center', color: colors.text, fontWeight: font.weight.medium, lineHeight: 16 },
});
