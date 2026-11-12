/** Ajuda e Suporte: perguntas frequentes, contato e telefones de emergência. */
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Card, ScreenHeader } from '@/components';
import { colors, font, radius } from '@/constants/theme';

const FAQ = [
  {
    q: 'Quanto tempo leva para meu reporte ser analisado?',
    a: 'Em geral, a equipe responsável analisa os reportes em até 72 horas. Você recebe uma notificação a cada mudança de status.',
  },
  {
    q: 'O que significam as cores no mapa?',
    a: 'Vermelho = em aberto (ainda não analisado), amarelo = em análise pela equipe e verde = problema resolvido.',
  },
  {
    q: 'Preciso enviar foto?',
    a: 'Não é obrigatório, mas uma foto ajuda muito a equipe a entender a gravidade e localizar o problema.',
  },
  {
    q: 'Meus dados ficam visíveis para outras pessoas?',
    a: 'Não. No mapa aparecem apenas o problema e o local. Seu nome e e-mail não são exibidos.',
  },
];

const EMERGENCY = [
  { label: 'Polícia Militar', number: '190' },
  { label: 'SAMU', number: '192' },
  { label: 'Bombeiros', number: '193' },
  { label: 'Defesa Civil', number: '199' },
];

export default function HelpScreen() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <View style={styles.flex}>
      <ScreenHeader title="Ajuda e Suporte" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Card variant="surface" style={styles.alert}>
          <Ionicons name="warning" size={22} color={colors.danger} />
          <Text style={styles.alertText}>
            O CidadeSegura não é um canal de emergência. Em situações de risco imediato, ligue para os números abaixo.
          </Text>
        </Card>

        <View style={styles.emergencyGrid}>
          {EMERGENCY.map((e) => (
            <Pressable
              key={e.number}
              style={styles.emergency}
              onPress={() => Linking.openURL(`tel:${e.number}`)}
              accessibilityRole="button"
              accessibilityLabel={`Ligar para ${e.label}, ${e.number}`}
            >
              <Text style={styles.emergencyNumber}>{e.number}</Text>
              <Text style={styles.emergencyLabel}>{e.label}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.section}>Perguntas frequentes</Text>
        {FAQ.map((item, i) => {
          const expanded = open === i;
          return (
            <Pressable
              key={item.q}
              onPress={() => setOpen(expanded ? null : i)}
              style={styles.faq}
              accessibilityRole="button"
              accessibilityState={{ expanded }}
            >
              <View style={styles.faqHeader}>
                <Text style={styles.faqQ}>{item.q}</Text>
                <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={20} color={colors.textSecondary} />
              </View>
              {expanded && <Text style={styles.faqA}>{item.a}</Text>}
            </Pressable>
          );
        })}

        <Text style={styles.section}>Fale conosco</Text>
        <Pressable style={styles.contact} onPress={() => Linking.openURL('mailto:suporte@cidadesegura.app')}>
          <Ionicons name="mail" size={22} color={colors.primary} />
          <Text style={styles.contactText}>suporte@cidadesegura.app</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.white },
  scroll: { padding: 20, paddingBottom: 40 },
  alert: { flexDirection: 'row', gap: 10, padding: 14, backgroundColor: colors.dangerLight },
  alertText: { flex: 1, fontSize: font.size.sm, color: colors.text, lineHeight: 19 },
  emergencyGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 12 },
  emergency: {
    flexBasis: '47%',
    flexGrow: 1,
    padding: 12,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  emergencyNumber: { fontSize: font.size.xxl, fontWeight: font.weight.heavy, color: colors.danger },
  emergencyLabel: { fontSize: font.size.sm, color: colors.textSecondary },
  section: { fontSize: font.size.lg, fontWeight: font.weight.bold, color: colors.text, marginTop: 28, marginBottom: 8 },
  faq: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border },
  faqHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  faqQ: { flex: 1, fontSize: font.size.md, fontWeight: font.weight.medium, color: colors.text },
  faqA: { marginTop: 8, fontSize: font.size.sm, color: colors.textSecondary, lineHeight: 20 },
  contact: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8 },
  contactText: { fontSize: font.size.md, color: colors.primary, fontWeight: font.weight.medium },
});
