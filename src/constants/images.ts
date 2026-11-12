import type { ImageSourcePropType } from 'react-native';

import type { LocalPhotoKey, ReportPhoto } from '@/types';

/**
 * Imagens empacotadas no app. Créditos e licenças em assets/images/CREDITOS.md.
 */
export const images = {
  cityNight: require('../../assets/images/cidade-noite.jpg'),
} as const;

const LOCAL_PHOTOS: Record<LocalPhotoKey, ImageSourcePropType> = {
  buraco: require('../../assets/images/buraco.jpg'),
  asfalto: require('../../assets/images/asfalto.jpg'),
  iluminacao: require('../../assets/images/iluminacao.jpg'),
  lixo: require('../../assets/images/lixo.jpg'),
  praca: require('../../assets/images/praca.png'),
};

/**
 * Converte a foto salva no reporte (que precisa ser serializável em JSON)
 * para algo que o componente <Image> entende.
 */
export function photoSource(photo?: ReportPhoto): ImageSourcePropType | undefined {
  if (!photo) return undefined;
  return photo.kind === 'local' ? LOCAL_PHOTOS[photo.key] : { uri: photo.uri };
}
