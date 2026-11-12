/** Botão padrão do app (azul sólido, contorno, Google e perigo). */
import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, font, radius } from '@/constants/theme';

type Variant = 'primary' | 'outline' | 'google' | 'danger';

interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  /** Mostra a seta "→" depois do texto (como em "Começar →" e "Próximo →"). */
  arrow?: boolean;
  /** Ícone à esquerda do texto. */
  leftIcon?: ReactNode;
  style?: StyleProp<ViewStyle>;
  size?: 'md' | 'lg';
}

const VARIANTS: Record<Variant, { bg: string; border: string; text: string; pressed: string }> = {
  primary: { bg: colors.primary, border: colors.primary, text: colors.white, pressed: colors.primaryDark },
  outline: { bg: colors.white, border: colors.primary, text: colors.primary, pressed: colors.primaryLight },
  google: { bg: colors.white, border: '#C9D1DC', text: colors.text, pressed: colors.surface },
  danger: { bg: colors.white, border: colors.danger, text: colors.danger, pressed: colors.dangerLight },
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  arrow = false,
  leftIcon,
  style,
  size = 'md',
}: ButtonProps) {
  const v = VARIANTS[variant];
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        size === 'lg' && styles.lg,
        { backgroundColor: pressed ? v.pressed : v.bg, borderColor: v.border },
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.text} />
      ) : (
        <View style={styles.content}>
          {leftIcon}
          <Text style={[styles.text, size === 'lg' && styles.textLg, { color: v.text }]}>{title}</Text>
          {arrow && <Ionicons name="arrow-forward" size={size === 'lg' ? 20 : 18} color={v.text} />}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 48,
    borderRadius: radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  lg: { height: 54 },
  content: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  text: { fontSize: font.size.md, fontWeight: font.weight.semibold },
  textLg: { fontSize: font.size.lg },
  disabled: { opacity: 0.55 },
});
