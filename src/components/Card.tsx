/** Container de card (branco com sombra, ou cinza claro "surface"). */
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius, shadow } from '@/constants/theme';

interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  variant?: 'elevated' | 'surface';
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export function Card({ children, onPress, variant = 'elevated', style, accessibilityLabel }: CardProps) {
  const base = [styles.card, variant === 'elevated' ? styles.elevated : styles.surface, style];

  if (!onPress) return <View style={base}>{children}</View>;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [base, pressed && styles.pressed]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg },
  elevated: { backgroundColor: colors.white, ...shadow.card },
  surface: { backgroundColor: colors.surface },
  pressed: { opacity: 0.85, transform: [{ scale: 0.99 }] },
});
