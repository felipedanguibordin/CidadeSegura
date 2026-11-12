/** Sobre o App: propósito, como funciona, grupo e créditos. */
import type { ComponentProps } from 'react';
import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Card, Logo, ScreenHeader } from '@/components';
import { APP_VERSION } from '@/constants/config';
import { colors, font, radius } from '@/constants/theme';

const HOW_IT_WORKS: { icon: ComponentProps<typeof Ionicons>['name']; title: string; text: string }[] = [
  { icon: 'camera', title: 'Registre', text: 'Escolha o tipo, descreva e fotografe o problema.' },
  { icon: 'send', title: 'Envie', text: 'O reporte vai para o órgão responsável com a localização.' },
  { icon: 'notifications', title: 'Acompanhe', text: 'Receba notificações a cada mudança de status.' },
];

const TEAM = ['Gustavo Pasqualin', 'Matheus Marques', 'Felipe Dangui'];

export default function AboutScreen() {
  return (
    <View style={styles.flex}>
      <ScreenHeader title="Sobre o App" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Logo size={64} />
          <Text style={styles.version}>Versão {APP_VERSION}</Text>
          <Text style={styles.lead}>
            O CidadeSegura conecta cidadãos e poder público para identificar e resolver problemas urbanos que afetam a
            segurança de todos: buracos, falta de iluminação, lixo acumulado, vazamentos e praças degradadas.
          </Text>
        </View>

        <Text style={styles.section}>Como funciona</Text>
        <View style={styles.steps}>
          {HOW_IT_WORKS.map((s) => (
            <Card key={s.title} variant="surface" style={styles.step}>
              <View style={styles.stepIcon}>
                <Ionicons name={s.icon} size={20} color={colors.white} />
              </View>
              <View style={styles.flexText}>
                <Text style={styles.stepTitle}>{s.title}</Text>
                <Text style={styles.stepText}>{s.text}</Text>
              </View>
            </Card>
          ))}
        </View>

        <Text style={styles.section}>Projeto acadêmico</Text>
        <Card variant="surface" style={styles.info}>
          <InfoRow label="Área" value="Segurança" />
          <InfoRow label="Tema" value="Aplicativo para reportar problemas urbanos" />
          <Text style={[styles.infoLabel, { marginTop: 8 }]}>Grupo</Text>
          {TEAM.map((name) => (
            <View key={name} style={styles.member}>
              <Ionicons name="person-circle" size={22} color={colors.primary} />
              <Text style={styles.memberName}>{name}</Text>
            </View>
          ))}
        </Card>

        <Text style={styles.section}>Créditos</Text>
        <Text style={styles.credits}>
          Fotos dos dados de demonstração: Wikimedia Commons (licenças CC BY-SA / domínio público). Detalhes em
          assets/images/CREDITOS.md.{' '}
          <Text style={styles.link} onPress={() => Linking.openURL('https://commons.wikimedia.org')}>
            commons.wikimedia.org
          </Text>
        </Text>
      </ScrollView>
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.white },
  flexText: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 40 },
  hero: { alignItems: 'center' },
  version: { marginTop: 4, fontSize: font.size.xs, color: colors.muted },
  lead: { marginTop: 16, fontSize: font.size.md, color: colors.textSecondary, textAlign: 'center', lineHeight: 22 },
  section: { fontSize: font.size.lg, fontWeight: font.weight.bold, color: colors.text, marginTop: 28, marginBottom: 12 },
  steps: { gap: 10 },
  step: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 14 },
  stepIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepTitle: { fontSize: font.size.md, fontWeight: font.weight.bold, color: colors.text },
  stepText: { fontSize: font.size.sm, color: colors.textSecondary, marginTop: 2 },
  info: { padding: 16, gap: 8, borderRadius: radius.lg },
  infoRow: { gap: 2 },
  infoLabel: { fontSize: font.size.xs, color: colors.muted, textTransform: 'uppercase', fontWeight: font.weight.bold },
  infoValue: { fontSize: font.size.md, color: colors.text },
  member: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  memberName: { fontSize: font.size.md, color: colors.text },
  credits: { fontSize: font.size.xs + 1, color: colors.textSecondary, lineHeight: 18 },
  link: { color: colors.primary },
});
