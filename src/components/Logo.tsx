/**
 * Logo do CidadeSegura: pin de localização com exclamação + nome bicolor.
 * O pin é desenhado com Views (quadrado com 3 cantos arredondados girado 45°),
 * assim não precisa de SVG nem imagem e escala em qualquer tamanho.
 */
import { StyleSheet, Text, View } from 'react-native';

import { colors, font } from '@/constants/theme';

interface LogoProps {
  /** Largura do pin em px. */
  size?: number;
  /** `light` = pin branco (fundo escuro); `primary` = pin azul (fundo claro). */
  variant?: 'light' | 'primary';
  showName?: boolean;
  /** Cor da palavra "Cidade" (a palavra "Segura" é sempre azul). */
  nameColor?: string;
}

export function LogoPin({ size = 72, variant = 'primary' }: Pick<LogoProps, 'size' | 'variant'>) {
  const pinColor = variant === 'light' ? colors.white : colors.primary;
  const innerColor = variant === 'light' ? colors.navyDeep : colors.white;
  const markColor = variant === 'light' ? colors.white : colors.primary;
  const inner = size * 0.62;

  return (
    // A altura extra acomoda a ponta do pin depois da rotação.
    <View style={{ width: size, height: size * 1.25, alignItems: 'center' }}>
      <View
        style={{
          width: size,
          height: size,
          backgroundColor: pinColor,
          borderTopLeftRadius: size / 2,
          borderTopRightRadius: size / 2,
          borderBottomLeftRadius: size / 2,
          transform: [{ rotate: '45deg' }],
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Círculo interno (desfaz a rotação para o "!" ficar em pé) */}
        <View
          style={{
            width: inner,
            height: inner,
            borderRadius: inner / 2,
            backgroundColor: innerColor,
            alignItems: 'center',
            justifyContent: 'center',
            transform: [{ rotate: '-45deg' }],
          }}
        >
          <Text style={{ color: markColor, fontSize: inner * 0.72, fontWeight: '900', lineHeight: inner * 0.86 }}>!</Text>
        </View>
      </View>
    </View>
  );
}

export function Logo({ size = 72, variant = 'primary', showName = true, nameColor }: LogoProps) {
  const nameSize = Math.max(22, size * 0.46);
  return (
    <View style={styles.container}>
      <LogoPin size={size} variant={variant} />
      {showName && (
        <Text style={[styles.name, { fontSize: nameSize }]} accessibilityRole="header">
          <Text style={{ color: nameColor ?? (variant === 'light' ? colors.white : colors.navyDeep) }}>Cidade</Text>
          <Text style={{ color: colors.primary }}>Segura</Text>
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  name: { marginTop: 4, fontWeight: font.weight.heavy, letterSpacing: -0.8 },
});
