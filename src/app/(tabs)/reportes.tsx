/** Meus Reportes: lista dos reportes do usuário com filtro por status. */
import { useMemo, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { Button, EmptyState, ReportCard, ScreenHeader, StatusFilter, type StatusFilterValue } from '@/components';
import { STATUS_ORDER } from '@/constants/problemTypes';
import { colors, font } from '@/constants/theme';
import { useAuthStore } from '@/store/authStore';
import { selectUserReports, useReportStore } from '@/store/reportStore';

export default function MyReportsScreen() {
  const userId = useAuthStore((s) => s.user?.id);
  const reports = useReportStore((s) => s.reports);
  const loading = useReportStore((s) => s.loading);
  const load = useReportStore((s) => s.load);
  const [filter, setFilter] = useState<StatusFilterValue>('todos');

  const mine = useMemo(() => selectUserReports(reports, userId), [reports, userId]);
  const visible = filter === 'todos' ? mine : mine.filter((r) => r.status === filter);

  const counts = useMemo(() => {
    const c: Partial<Record<StatusFilterValue, number>> = { todos: mine.length };
    STATUS_ORDER.forEach((s) => (c[s] = mine.filter((r) => r.status === s).length));
    return c;
  }, [mine]);

  return (
    <View style={styles.flex}>
      <ScreenHeader title="Meus Reportes" showBack={false} />
      <View style={styles.filters}>
        <StatusFilter value={filter} onChange={setFilter} counts={counts} />
      </View>

      <FlatList
        data={visible}
        keyExtractor={(r) => r.id}
        renderItem={({ item }) => <ReportCard report={item} detailed />}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
        ListHeaderComponent={
          mine.length > 0 ? (
            <Text style={styles.summary}>
              Você já fez {mine.length} {mine.length === 1 ? 'reporte' : 'reportes'}.{' '}
              {counts.resolvido ? `${counts.resolvido} já ${counts.resolvido === 1 ? 'foi resolvido' : 'foram resolvidos'}! 🎉` : ''}
            </Text>
          ) : undefined
        }
        ListEmptyComponent={
          loading ? undefined : (
            <EmptyState
              icon="document-text-outline"
              title={filter === 'todos' ? 'Você ainda não fez reportes' : 'Nenhum reporte com este status'}
              message="Encontrou um problema na rua? Reporte em poucos passos."
              actionLabel="Novo Reporte"
              onAction={() => router.push('/novo-reporte')}
            />
          )
        }
      />

      {mine.length > 0 && (
        <View style={styles.footer}>
          <Button title="Novo Reporte" arrow onPress={() => router.push('/novo-reporte')} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.surfaceAlt },
  filters: { paddingVertical: 12, backgroundColor: colors.white },
  list: { padding: 16, gap: 12, flexGrow: 1 },
  summary: { fontSize: font.size.sm, color: colors.textSecondary, marginBottom: 4 },
  footer: {
    padding: 16,
    backgroundColor: colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
});
