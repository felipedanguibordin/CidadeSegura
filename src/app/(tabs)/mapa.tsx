/** Mapa de Reportes: pins por status, filtro, legenda e "minha localização". */
import { useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import {
  MapLegend,
  ReportCard,
  ReportsMap,
  ScreenHeader,
  StatusFilter,
  type ReportsMapHandle,
  type StatusFilterValue,
} from '@/components';
import { colors, shadow } from '@/constants/theme';
import { useUserLocation } from '@/hooks/useUserLocation';
import { useReportStore } from '@/store/reportStore';
import type { Report } from '@/types';

export default function MapScreen() {
  const reports = useReportStore((s) => s.reports);
  const mapRef = useRef<ReportsMapHandle>(null);
  const { location, loading, locate } = useUserLocation();

  const [filter, setFilter] = useState<StatusFilterValue>('todos');
  const [selected, setSelected] = useState<Report | null>(null);

  const visible = useMemo(
    () => (filter === 'todos' ? reports : reports.filter((r) => r.status === filter)),
    [reports, filter],
  );

  async function handleLocate() {
    const coords = await locate();
    if (coords) mapRef.current?.centerOn(coords);
  }

  return (
    <View style={styles.flex}>
      <ScreenHeader title="Mapa de Reportes" onBack={() => router.navigate('/inicio')} />

      <View style={styles.flex}>
        <ReportsMap
          ref={mapRef}
          reports={visible}
          selectedId={selected?.id}
          onSelect={setSelected}
          userLocation={location}
        />

        {/* Filtro por status (sobre o mapa) */}
        <View style={styles.filters}>
          <StatusFilter
            value={filter}
            onChange={(v) => {
              setFilter(v);
              setSelected(null);
            }}
          />
        </View>

        {/* Rodapé: legenda + botão de localização + card do pin selecionado */}
        <View style={styles.bottom} pointerEvents="box-none">
          <View style={styles.bottomRow} pointerEvents="box-none">
            <MapLegend />
            <Pressable
              style={styles.fab}
              onPress={handleLocate}
              accessibilityRole="button"
              accessibilityLabel="Centralizar na minha localização"
            >
              {loading ? (
                <ActivityIndicator color={colors.primary} />
              ) : (
                <Ionicons name="locate" size={26} color={colors.primary} />
              )}
            </Pressable>
          </View>
          {selected && <ReportCard report={selected} detailed />}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  filters: { position: 'absolute', top: 12, left: 0, right: 0 },
  bottom: { position: 'absolute', left: 12, right: 12, bottom: 12, gap: 12 },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  fab: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.card,
  },
});
