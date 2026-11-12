/**
 * Mapa interativo (Android/iOS) com react-native-maps.
 * Na web, o Metro usa automaticamente ReportsMap.web.tsx.
 */
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { DEFAULT_REGION } from '@/constants/config';
import { colors } from '@/constants/theme';
import { StatusPin } from './StatusPin';
import type { ReportsMapHandle, ReportsMapProps } from './types';

export const ReportsMap = forwardRef<ReportsMapHandle, ReportsMapProps>(function ReportsMap(
  { reports, selectedId, onSelect, userLocation, style },
  ref,
) {
  const mapRef = useRef<MapView>(null);

  // Marcadores customizados precisam "redesenhar" uma vez e depois podem
  // parar de rastrear mudanças (melhora muito a performance no Android).
  const [tracksViewChanges, setTracksViewChanges] = useState(true);
  useEffect(() => {
    setTracksViewChanges(true);
    const t = setTimeout(() => setTracksViewChanges(false), 600);
    return () => clearTimeout(t);
  }, [reports, selectedId]);

  useImperativeHandle(ref, () => ({
    centerOn(coords) {
      mapRef.current?.animateToRegion({ ...coords, latitudeDelta: 0.02, longitudeDelta: 0.02 }, 500);
    },
  }));

  return (
    <MapView
      ref={mapRef}
      style={[StyleSheet.absoluteFill, style]}
      initialRegion={DEFAULT_REGION}
      onPress={(e) => {
        // Toque no mapa (fora de um pin) limpa a seleção.
        if (e.nativeEvent.action !== 'marker-press') onSelect?.(null);
      }}
      toolbarEnabled={false}
    >
      {reports.map((report) => (
        <Marker
          key={report.id}
          coordinate={report.coordinates}
          anchor={{ x: 0.5, y: 1 }}
          tracksViewChanges={tracksViewChanges}
          onPress={() => onSelect?.(report)}
          title={report.title}
        >
          <StatusPin status={report.status} selected={report.id === selectedId} />
        </Marker>
      ))}

      {userLocation && (
        <Marker coordinate={userLocation} anchor={{ x: 0.5, y: 0.5 }} tracksViewChanges={false} title="Você está aqui">
          <View style={styles.userHalo}>
            <View style={styles.userDot} />
          </View>
        </Marker>
      )}
    </MapView>
  );
});

const styles = StyleSheet.create({
  userHalo: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(0,102,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: colors.white,
  },
});
