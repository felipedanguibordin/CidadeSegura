/** Campo de texto com ícone à esquerda, olho para senha e mensagem de erro. */
import { forwardRef, useState, type ComponentProps, type ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, font, radius } from '@/constants/theme';

interface InputProps extends TextInputProps {
  icon?: ComponentProps<typeof Ionicons>['name'];
  /** Rótulo acima do campo (opcional; o login usa só placeholder). */
  label?: string;
  error?: string;
  /** Campo de senha com botão de mostrar/ocultar. */
  password?: boolean;
}

export const Input = forwardRef<ComponentRef<typeof TextInput>, InputProps>(function Input(
  { icon, label, error, password = false, style, multiline, ...rest },
  ref,
) {
  const [hidden, setHidden] = useState(true);
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.field,
          multiline && styles.multiline,
          focused && styles.focused,
          !!error && styles.errorBorder,
        ]}
      >
        {icon && <Ionicons name={icon} size={20} color={colors.textSecondary} style={styles.icon} />}
        <TextInput
          {...rest}
          ref={ref}
          placeholderTextColor={colors.muted}
          secureTextEntry={password && hidden}
          multiline={multiline}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          style={[styles.input, multiline && styles.inputMultiline, style]}
        />
        {password && (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            hitSlop={10}
            accessibilityLabel={hidden ? 'Mostrar senha' : 'Ocultar senha'}
          >
            <Ionicons name={hidden ? 'eye-off-outline' : 'eye-outline'} size={22} color={colors.textSecondary} />
          </Pressable>
        )}
      </View>
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: { gap: 6 },
  label: { fontSize: font.size.sm, fontWeight: font.weight.semibold, color: colors.text },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    backgroundColor: colors.white,
  },
  multiline: { height: 110, alignItems: 'flex-start', paddingVertical: 12 },
  focused: { borderColor: colors.primary },
  errorBorder: { borderColor: colors.danger },
  icon: { marginRight: 12 },
  input: { flex: 1, fontSize: font.size.md, color: colors.text, height: '100%' },
  inputMultiline: { textAlignVertical: 'top' },
  error: { color: colors.danger, fontSize: font.size.xs },
});
