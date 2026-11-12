/** Card de atalho da Home (ícone azul + rótulo em duas linhas). */
import type { ComponentProps } from 'react';
import { StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, font } from '@/constants/theme';
import { Card } from './Card';

interface ShortcutCardProps {
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
  onPress: () => void;
}

export function ShortcutCard({ icon, label, onPress }: ShortcutCardProps) {
  return (
    <Card variant="surface" onPress={onPress} style={styles.card} accessibilityLabel={label.replace('\n', ' ')}>
      <Ionicons name={icon} size={30} color={colors.primary} />
      <Text style={styles.label}>{label}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 8,
    borderWidth: 1,
    borderColor: '#E8EDF4',
  },
  label: {
    textAlign: 'center',
    fontSize: font.size.sm,
    fontWeight: font.weight.semibold,
    color: colors.text,
    lineHeight: 17,
  },
});
