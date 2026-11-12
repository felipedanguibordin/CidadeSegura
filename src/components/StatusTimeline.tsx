/**
 * Timeline "Acompanhe o andamento":
 * Reporte registrado → Em análise → Solução.
 * - etapa concluída: círculo azul com check;
 * - etapa atual: anel azul com ponto;
 * - etapa futura: círculo cinza.
 */
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, font } from '@/constants/theme';
import type { Report, ReportStatus } from '@/types';
import { formatDateTime } from '@/utils/date';

const STEPS: { status: ReportStatus; label: string }[] = [
  { status: 'aberto', label: 'Reporte registrado' },
  { status: 'analise', label: 'Em análise' },
  { status: 'resolvido', label: 'Solução' },
];

export function StatusTimeline({ report }: { report: Report }) {
  const currentIndex = STEPS.findIndex((s) => s.status === report.status);
  const resolved = report.status === 'resolvido';

  return (
    <View>
      {STEPS.map((step, i) => {
        const event = report.history.find((h) => h.status === step.status);
        // A última etapa já alcançada é a "atual", exceto quando o reporte está resolvido.
        const done = i < currentIndex || (resolved && i === currentIndex);
        const current = i === currentIndex && !resolved;
        const reached = done || current;
        const isLast = i === STEPS.length - 1;

        return (
          <View key={step.status} style={styles.row}>
            <View style={styles.rail}>
              {done ? (
                <View style={[styles.dot, styles.dotDone]}>
                  <Ionicons name="checkmark" size={14} color={colors.white} />
                </View>
              ) : current ? (
                <View style={[styles.dot, styles.dotCurrent]}>
                  <View style={styles.dotInner} />
                </View>
              ) : (
                <View style={[styles.dot, styles.dotPending]} />
              )}
              {!isLast && <View style={[styles.line, i < currentIndex && styles.lineDone]} />}
            </View>
            <View style={[styles.content, isLast && styles.contentLast]}>
              <Text style={[styles.label, reached ? styles.labelActive : styles.labelPending]}>{step.label}</Text>
              {event && <Text style={styles.date}>{formatDateTime(event.date)}</Text>}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const DOT = 22;

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  rail: { width: DOT, alignItems: 'center' },
  dot: { width: DOT, height: DOT, borderRadius: DOT / 2, alignItems: 'center', justifyContent: 'center' },
  dotDone: { backgroundColor: colors.primary },
  dotCurrent: { borderWidth: 2, borderColor: colors.primary, backgroundColor: colors.white },
  dotInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  dotPending: { backgroundColor: '#DDE2EA' },
  line: { flex: 1, width: 2, backgroundColor: '#DDE2EA', marginVertical: 2, minHeight: 22 },
  lineDone: { backgroundColor: colors.primary },
  content: { flex: 1, marginLeft: 14, paddingBottom: 18 },
  contentLast: { paddingBottom: 0 },
  label: { fontSize: font.size.md, lineHeight: DOT },
  labelActive: { color: colors.primary, fontWeight: font.weight.semibold },
  labelPending: { color: colors.textSecondary },
  date: { fontSize: font.size.sm, color: colors.textSecondary, marginTop: 1 },
});
