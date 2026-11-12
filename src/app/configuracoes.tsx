/** Configurações: preferências de notificação/localização e dados de demonstração. */
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { Button, ScreenHeader } from '@/components';
import { colors, font } from '@/constants/theme';
import { resetDatabase } from '@/services';
import { useAuthStore } from '@/store/authStore';
import { useNotificationStore } from '@/store/notificationStore';
import { useReportStore } from '@/store/reportStore';
import { useSettingsStore } from '@/store/settingsStore';
import { confirmDialog, showMessage } from '@/utils/dialog';

type SettingKey = 'pushNotifications' | 'emailUpdates' | 'shareLocation';

const OPTIONS: { key: SettingKey; title: string; description: string }[] = [
  { key: 'pushNotifications', title: 'Notificações no celular', description: 'Avisos quando seus reportes forem atualizados.' },
  { key: 'emailUpdates', title: 'Atualizações por e-mail', description: 'Resumo semanal dos seus reportes.' },
  { key: 'shareLocation', title: 'Usar minha localização', description: 'Preenche o endereço automaticamente no Novo Reporte.' },
];

export default function SettingsScreen() {
  const settings = useSettingsStore();
  const user = useAuthStore((s) => s.user);

  async function handleReset() {
    const ok = await confirmDialog(
      'Restaurar dados de demonstração',
      'Os reportes e notificações voltarão ao estado inicial. Reportes criados por você serão apagados.',
      { confirmText: 'Restaurar', destructive: true },
    );
    if (!ok) return;
    await resetDatabase();
    await useReportStore.getState().load();
    if (user) await useNotificationStore.getState().load(user.id);
    showMessage('Pronto!', 'Os dados de demonstração foram restaurados.');
  }

  return (
    <View style={styles.flex}>
      <ScreenHeader title="Configurações" />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.section}>Preferências</Text>
        {OPTIONS.map((opt) => (
          <View key={opt.key} style={styles.row}>
            <View style={styles.texts}>
              <Text style={styles.title}>{opt.title}</Text>
              <Text style={styles.description}>{opt.description}</Text>
            </View>
            <Switch
              value={settings[opt.key]}
              onValueChange={() => settings.toggle(opt.key)}
              trackColor={{ true: colors.primary, false: '#D1D5DB' }}
              thumbColor={colors.white}
              accessibilityLabel={opt.title}
            />
          </View>
        ))}

        <Text style={styles.section}>Dados</Text>
        <Text style={styles.description}>
          Este app usa dados locais de demonstração (sem servidor). Você pode restaurá-los a qualquer momento.
        </Text>
        <Button title="Restaurar dados de demonstração" variant="outline" onPress={handleReset} style={{ marginTop: 12 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.white },
  scroll: { padding: 20 },
  section: { fontSize: font.size.sm, fontWeight: font.weight.bold, color: colors.muted, textTransform: 'uppercase', marginTop: 12, marginBottom: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  texts: { flex: 1 },
  title: { fontSize: font.size.md, fontWeight: font.weight.medium, color: colors.text },
  description: { fontSize: font.size.sm, color: colors.textSecondary, marginTop: 2, lineHeight: 19 },
});
