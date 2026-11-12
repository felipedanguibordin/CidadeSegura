/**
 * Cabeçalho das telas internas: seta de voltar + título + ação opcional.
 * `light` = fundo branco (Novo Reporte, Mapa); `dark` = azul-marinho (Notificações).
 */
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { colors, font } from '@/constants/theme';

interface ScreenHeaderProps {
  title: string;
  variant?: 'light' | 'dark';
  /** Esconde a seta (ex.: telas que são abas). */
  showBack?: boolean;
  onBack?: () => void;
  right?: ReactNode;
  /** `center` como no design; `left` para cabeçalhos escuros. */
  align?: 'center' | 'left';
  /** Quando a tela já trata a safe area (ex.: dentro de outro cabeçalho). */
  ignoreSafeArea?: boolean;
}

export function ScreenHeader({
  title,
  variant = 'light',
  showBack = true,
  onBack,
  right,
  align = 'center',
  ignoreSafeArea = false,
}: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();
  const dark = variant === 'dark';
  const fg = dark ? colors.white : colors.text;

  const goBack = () => {
    if (onBack) return onBack();
    if (router.canGoBack()) router.back();
    else router.replace('/inicio');
  };

  return (
    <View
      style={[
        styles.container,
        { paddingTop: (ignoreSafeArea ? 0 : insets.top) + 10, backgroundColor: dark ? colors.navyDark : colors.white },
        !dark && styles.lightBorder,
      ]}
    >
      <View style={styles.side}>
        {showBack && (
          <Pressable onPress={goBack} hitSlop={12} accessibilityRole="button" accessibilityLabel="Voltar">
            <Ionicons name="chevron-back" size={26} color={fg} />
          </Pressable>
        )}
      </View>
      <Text
        numberOfLines={1}
        style={[styles.title, { color: fg }, align === 'left' ? styles.titleLeft : styles.titleCenter]}
        accessibilityRole="header"
      >
        {title}
      </Text>
      <View style={[styles.side, styles.sideRight]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  lightBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  side: { width: 40 },
  sideRight: { alignItems: 'flex-end' },
  title: { flex: 1, fontSize: font.size.lg, fontWeight: font.weight.bold },
  titleCenter: { textAlign: 'center' },
  titleLeft: { textAlign: 'left', marginLeft: 4 },
});
