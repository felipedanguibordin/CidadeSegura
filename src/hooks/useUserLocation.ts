/** Pede permissão e obtém a localização atual do usuário (expo-location). */
import { useCallback, useState } from 'react';
import * as Location from 'expo-location';

import type { Coordinates } from '@/types';
import { showMessage } from '@/utils/dialog';

export function useUserLocation() {
  const [location, setLocation] = useState<Coordinates | null>(null);
  const [loading, setLoading] = useState(false);

  /** Retorna a coordenada atual, ou null se a permissão for negada/falhar. */
  const locate = useCallback(async (): Promise<Coordinates | null> => {
    setLoading(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        showMessage('Localização desativada', 'Permita o acesso à localização para usar este recurso.');
        return null;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const coords = { latitude: pos.coords.latitude, longitude: pos.coords.longitude };
      setLocation(coords);
      return coords;
    } catch {
      showMessage('Não foi possível obter sua localização', 'Verifique se o GPS está ligado e tente novamente.');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { location, loading, locate };
}

/** Converte coordenadas em um endereço legível ("Rua X, 123 - Bairro"). */
export async function addressFromCoords(coords: Coordinates): Promise<string | null> {
  try {
    const [place] = await Location.reverseGeocodeAsync(coords);
    if (!place) return null;
    const street = [place.street, place.streetNumber].filter(Boolean).join(', ');
    return [street || place.name, place.district || place.city].filter(Boolean).join(' - ') || null;
  } catch {
    // reverseGeocode não é suportado na web sem chave de API.
    return null;
  }
}
