/**
 * Foto do reporte. Quando não há foto, mostra um placeholder
 * com o ícone da categoria (assim nenhum card fica "quebrado").
 */
import type { ReactNode } from 'react';
import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { photoSource } from '@/constants/images';
import { getProblemType } from '@/constants/problemTypes';
import { colors } from '@/constants/theme';
import type { ProblemType, ReportPhoto } from '@/types';

interface ReportImageProps {
  photo?: ReportPhoto;
  type: ProblemType;
  style?: StyleProp<ViewStyle>;
  iconSize?: number;
  /** Conteúdo sobreposto (ex.: badge de status no canto). */
  children?: ReactNode;
}

export function ReportImage({ photo, type, style, iconSize = 28, children }: ReportImageProps) {
  const source = photoSource(photo);
  return (
    <View style={[styles.container, style]}>
      {source ? (
        <Image source={source} style={styles.image} resizeMode="cover" accessibilityIgnoresInvertColors />
      ) : (
        <View style={styles.placeholder}>
          <MaterialCommunityIcons name={getProblemType(type).icon} size={iconSize} color={colors.primary} />
        </View>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { overflow: 'hidden', backgroundColor: colors.primaryLight },
  // width/height explícitos: no react-native-web o absoluteFill não sobrepõe o tamanho original da foto.
  image: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
