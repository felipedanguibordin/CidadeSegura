/**
 * Versão WEB do mapa.
 * O react-native-maps não funciona no navegador, então desenhamos um
 * "mapa ilustrado" (ruas, parques e rio) e posicionamos os pins projetando
 * latitude/longitude dentro da área visível. Serve para demonstrar o app
 * no navegador; no celular (Expo Go) o mapa real é usado.
 */
import { forwardRef, useImperativeHandle, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native';

import { DEFAULT_REGION } from '@/constants/config';
import { colors } from '@/constants/theme';
import type { Coordinates } from '@/types';
import { StatusPin } from './StatusPin';
import type { ReportsMapHandle, ReportsMapProps } from './types';

const PIN = 30;

/** Ruas "desenhadas": [x%, y%, largura%, rotação, principal?] */
const STREETS: [number, number, number, number, boolean][] = [
  [-10, 18, 130, -8, false],
  [-10, 42, 130, -8, true],
  [-10, 66, 130, -8, false],
  [-10, 88, 130, -8, false],
  [10, -10, 130, 78, false],
  [38, -10, 130, 78, true],
  [66, -10, 130, 78, false],
  [-20, 30, 160, 35, false],
];

export const ReportsMap = forwardRef<ReportsMapHandle, ReportsMapProps>(function ReportsMap(
  { reports, selectedId, onSelect, userLocation, style },
  ref,
) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [center, setCenter] = useState<Coordinates>({
    latitude: DEFAULT_REGION.latitude,
    longitude: DEFAULT_REGION.longitude,
  });

  useImperativeHandle(ref, () => ({ centerOn: setCenter }));

  // Limites da área visível: inclui todos os reportes com uma margem.
  const bounds = useMemo(() => {
    const lats = reports.map((r) => r.coordinates.latitude).concat(center.latitude);
    const lngs = reports.map((r) => r.coordinates.longitude).concat(center.longitude);
    const pad = 0.004;
    return {
      minLat: Math.min(...lats) - pad,
      maxLat: Math.max(...lats) + pad,
      minLng: Math.min(...lngs) - pad,
      maxLng: Math.max(...lngs) + pad,
    };
  }, [reports, center]);

  /** Converte coordenada → posição em pixels dentro do componente. */
  const project = (c: Coordinates) => ({
    left: ((c.longitude - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * (size.width - PIN * 2) + PIN,
    top: ((bounds.maxLat - c.latitude) / (bounds.maxLat - bounds.minLat)) * (size.height - PIN * 3) + PIN,
  });

  const onLayout = (e: LayoutChangeEvent) => setSize(e.nativeEvent.layout);

  return (
    <Pressable style={[StyleSheet.absoluteFill, styles.map, style]} onLayout={onLayout} onPress={() => onSelect?.(null)}>
      {/* Parques e rio decorativos */}
      <View style={[styles.park, { left: '58%', top: '8%', width: '30%', height: '18%' }]} />
      <View style={[styles.park, { left: '6%', top: '70%', width: '22%', height: '16%' }]} />
      <View style={[styles.park, { left: '72%', top: '60%', width: '20%', height: '22%' }]} />
      <View style={styles.river} />

      {STREETS.map(([x, y, w, rot, main], i) => (
        <View
          key={i}
          style={[
            main ? styles.mainStreet : styles.street,
            { left: `${x}%`, top: `${y}%`, width: `${w}%`, transform: [{ rotate: `${rot}deg` }] },
          ]}
        />
      ))}

      {size.width > 0 &&
        reports.map((report) => {
          const pos = project(report.coordinates);
          const selected = report.id === selectedId;
          return (
            <Pressable
              key={report.id}
              accessibilityRole="button"
              accessibilityLabel={report.title}
              onPress={(e) => {
                e.stopPropagation();
                onSelect?.(report);
              }}
              style={{
                position: 'absolute',
                left: pos.left - PIN / 2,
                top: pos.top - PIN * 1.3,
                zIndex: selected ? 2 : 1,
              }}
            >
              <StatusPin status={report.status} selected={selected} />
            </Pressable>
          );
        })}

      {size.width > 0 && userLocation && (
        <View style={[styles.userHalo, { left: project(userLocation).left - 13, top: project(userLocation).top - 13 }]}>
          <View style={styles.userDot} />
        </View>
      )}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  map: { backgroundColor: '#EEF0F3', overflow: 'hidden', cursor: 'auto' },
  street: { position: 'absolute', height: 8, backgroundColor: colors.white },
  mainStreet: {
    position: 'absolute',
    height: 14,
    backgroundColor: '#FBE7B5',
    borderColor: '#F2D48A',
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  park: { position: 'absolute', backgroundColor: '#D7EED9', borderRadius: 12 },
  river: {
    position: 'absolute',
    left: '-10%',
    top: '76%',
    width: '130%',
    height: 18,
    backgroundColor: '#C9DDF7',
    transform: [{ rotate: '-18deg' }],
  },
  userHalo: {
    position: 'absolute',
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
