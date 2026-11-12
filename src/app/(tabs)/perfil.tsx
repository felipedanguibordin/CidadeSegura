/** Perfil: avatar, nome, e-mail, menu e "Sair". */
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, MenuItem } from '@/components';
import { colors, font } from '@/constants/theme';
import { useAuthStore } from '@/store/authStore';
import { confirmDialog } from '@/utils/dialog';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  async function handleLogout() {
    const ok = await confirmDialog('Sair da conta', 'Deseja realmente sair?', { confirmText: 'Sair', destructive: true });
    if (ok) await logout(); // O Stack.Protected volta para a tela de abertura.
  }

  return (
    <ScrollView style={styles.flex} contentContainerStyle={{ paddingBottom: 32 }}>
      <StatusBar style="light" />
      <View style={[styles.header, { paddingTop: insets.top + 24 }]}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={52} color={colors.navyDark} />
        </View>
        <Text style={styles.name}>{user?.name}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        {user?.provider === 'google' && (
          <View style={styles.provider}>
            <Ionicons name="logo-google" size={12} color={colors.white} />
            <Text style={styles.providerText}>Conectado com Google</Text>
          </View>
        )}
      </View>

      <View style={styles.menu}>
        <MenuItem icon="list" label="Meus Reportes" onPress={() => router.navigate('/reportes')} />
        <MenuItem icon="settings" label="Configurações" onPress={() => router.push('/configuracoes')} />
        <MenuItem icon="help-circle" label="Ajuda e Suporte" onPress={() => router.push('/ajuda')} />
        <MenuItem icon="information-circle" label="Sobre o App" onPress={() => router.push('/sobre')} last />
      </View>

      <Button
        title="Sair"
        variant="danger"
        onPress={handleLogout}
        leftIcon={<Ionicons name="log-out-outline" size={20} color={colors.danger} />}
        style={styles.logout}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.white },
  header: {
    backgroundColor: colors.navyDark,
    alignItems: 'center',
    paddingBottom: 36,
    // Curva na base do cabeçalho, como no design
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  name: { marginTop: 14, color: colors.white, fontSize: font.size.xl, fontWeight: font.weight.bold },
  email: { marginTop: 2, color: 'rgba(255,255,255,0.85)', fontSize: font.size.sm },
  provider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  providerText: { color: colors.white, fontSize: font.size.xs },
  menu: { paddingHorizontal: 20, marginTop: 12 },
  logout: { marginHorizontal: 20, marginTop: 20 },
});
