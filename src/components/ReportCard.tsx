/** Card de reporte em linha: foto à esquerda, título, status e "Há X dias". */
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { problemTypeLabel } from '@/constants/problemTypes';
import { colors, font, radius } from '@/constants/theme';
import type { Report } from '@/types';
import { timeAgo } from '@/utils/date';
import { Card } from './Card';
import { ReportImage } from './ReportImage';
import { StatusBadge } from './StatusBadge';

interface ReportCardProps {
  report: Report;
  /** Mostra endereço e categoria (lista "Meus Reportes"). */
  detailed?: boolean;
}

export function ReportCard({ report, detailed = false }: ReportCardProps) {
  return (
    <Card
      onPress={() => router.push(`/reporte/${report.id}`)}
      style={styles.card}
      accessibilityLabel={`${report.title}, ${report.address}`}
    >
      <ReportImage photo={report.photo} type={report.type} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>
          {report.title}
        </Text>
        {detailed && (
          <Text style={styles.address} numberOfLines={1}>
            {problemTypeLabel(report.type)} · {report.address}
          </Text>
        )}
        <StatusBadge status={report.status} />
        <View style={styles.meta}>
          <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
          <Text style={styles.metaText}>{timeAgo(report.createdAt)}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.muted} style={styles.chevron} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 10, gap: 12 },
  image: { width: 92, height: 76, borderRadius: radius.md },
  body: { flex: 1, gap: 5 },
  title: { fontSize: font.size.md, fontWeight: font.weight.bold, color: colors.text },
  address: { fontSize: font.size.xs, color: colors.textSecondary },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: font.size.xs, color: colors.textSecondary },
  chevron: { marginRight: 2 },
});
