/** Detalhes do Reporte: foto, status, descrição, datas e timeline. */
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, EmptyState, ReportImage, ScreenHeader, StatusBadge, StatusTimeline } from '@/components';
import { getProblemType, problemTypeLabel } from '@/constants/problemTypes';
import { colors, font, radius } from '@/constants/theme';
import { reportService } from '@/services';
import { useAuthStore } from '@/store/authStore';
import { useReportStore } from '@/store/reportStore';
import type { Report } from '@/types';
import { formatDate } from '@/utils/date';

export default function ReportDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const userId = useAuthStore((s) => s.user?.id);
  const advanceStatus = useReportStore((s) => s.advanceStatus);

  // Usa o reporte da store; se ainda não carregou (ex.: link direto), busca no serviço.
  const fromStore = useReportStore((s) => s.reports.find((r) => r.id === id));
  const [fetched, setFetched] = useState<Report | null | undefined>(undefined);
  const [advancing, setAdvancing] = useState(false);
  const report = fromStore ?? fetched;

  useEffect(() => {
    if (!fromStore && id) reportService.getById(id).then(setFetched);
  }, [fromStore, id]);

  if (!report) {
    return (
      <View style={styles.flex}>
        <ScreenHeader title="Detalhes do Reporte" variant="dark" align="left" />
        {fetched === null ? (
          <EmptyState icon="alert-circle-outline" title="Reporte não encontrado" message="Ele pode ter sido removido." />
        ) : (
          <ActivityIndicator style={{ marginTop: 40 }} color={colors.primary} />
        )}
      </View>
    );
  }

  const isOwner = report.userId === userId;

  async function simulateUpdate() {
    if (!userId) return;
    setAdvancing(true);
    try {
      await advanceStatus(report!.id, userId);
    } finally {
      setAdvancing(false);
    }
  }

  return (
    <View style={styles.flex}>
      <StatusBar style="light" />
      <ScreenHeader title="Detalhes do Reporte" variant="dark" align="left" />

      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        <ReportImage photo={report.photo} type={report.type} style={styles.photo} iconSize={64}>
          <View style={styles.badgePos}>
            <StatusBadge status={report.status} variant="solid" />
          </View>
        </ReportImage>

        <View style={styles.body}>
          <View style={styles.typeRow}>
            <MaterialCommunityIcons name={getProblemType(report.type).icon} size={16} color={colors.primary} />
            <Text style={styles.typeText}>{problemTypeLabel(report.type)}</Text>
          </View>

          <Text style={styles.title}>{report.title}</Text>
          <Text style={styles.description}>{report.description}</Text>

          <View style={styles.addressRow}>
            <Ionicons name="location-outline" size={18} color={colors.textSecondary} />
            <Text style={styles.address}>{report.address}</Text>
          </View>

          <View style={styles.dates}>
            <DateInfo icon="calendar-outline" label="Criado em" date={report.createdAt} />
            <DateInfo icon="time-outline" label="Atualizado em" date={report.updatedAt} />
          </View>

          <Text style={styles.sectionTitle}>Acompanhe o andamento:</Text>
          <StatusTimeline report={report} />

          {/* Apenas para a demonstração com backend mockado */}
          {isOwner && report.status !== 'resolvido' && (
            <View style={styles.demoBox}>
              <Text style={styles.demoText}>
                Modo demonstração: simule a prefeitura atualizando este reporte para ver a timeline e as notificações mudarem.
              </Text>
              <Button title="Simular atualização" variant="outline" onPress={simulateUpdate} loading={advancing} />
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

function DateInfo({ icon, label, date }: { icon: 'calendar-outline' | 'time-outline'; label: string; date: string }) {
  return (
    <View style={styles.dateItem}>
      <Ionicons name={icon} size={22} color={colors.textSecondary} />
      <View>
        <Text style={styles.dateLabel}>{label}</Text>
        <Text style={styles.dateValue}>{formatDate(date)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.white },
  photo: { width: '100%', height: 220 },
  badgePos: { position: 'absolute', top: 12, right: 12 },
  body: { padding: 16, gap: 8 },
  typeRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  typeText: { color: colors.primary, fontSize: font.size.xs, fontWeight: font.weight.bold, textTransform: 'uppercase' },
  title: { fontSize: font.size.xl + 2, fontWeight: font.weight.bold, color: colors.text },
  description: { fontSize: font.size.md, color: colors.textSecondary, lineHeight: 22 },
  addressRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  address: { flex: 1, fontSize: font.size.sm, color: colors.textSecondary },
  dates: {
    flexDirection: 'row',
    marginTop: 8,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  dateItem: { flex: 1, flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  dateLabel: { fontSize: font.size.sm, color: colors.textSecondary },
  dateValue: { fontSize: font.size.sm, color: colors.textSecondary },
  sectionTitle: { fontSize: font.size.md + 1, fontWeight: font.weight.bold, color: colors.text, marginTop: 12, marginBottom: 8 },
  demoBox: {
    marginTop: 24,
    padding: 14,
    gap: 12,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  demoText: { fontSize: font.size.xs + 1, color: colors.textSecondary, lineHeight: 18 },
});
