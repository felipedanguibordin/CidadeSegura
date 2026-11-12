/**
 * Layout raiz (Expo Router).
 * - Restaura a sessão salva antes de mostrar qualquer tela;
 * - Separa as rotas públicas (abertura/login/cadastro) das protegidas
 *   com Stack.Protected: ao logar/deslogar o router troca de grupo sozinho;
 * - Carrega reportes e notificações sempre que o usuário muda.
 */
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LogoPin } from '@/components';
import { colors } from '@/constants/theme';
import { useAuthStore } from '@/store/authStore';
import { useNotificationStore } from '@/store/notificationStore';
import { useReportStore } from '@/store/reportStore';

export default function RootLayout() {
  const user = useAuthStore((s) => s.user);
  const ready = useAuthStore((s) => s.ready);
  const restoreSession = useAuthStore((s) => s.restoreSession);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  // Dados do usuário logado
  useEffect(() => {
    if (user) {
      useReportStore.getState().load();
      useNotificationStore.getState().load(user.id);
    } else {
      useNotificationStore.getState().reset();
    }
  }, [user]);

  if (!ready) {
    return (
      <View style={styles.loading}>
        <LogoPin size={64} variant="light" />
        <ActivityIndicator color={colors.white} style={{ marginTop: 24 }} />
      </View>
    );
  }

  const loggedIn = !!user;

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        {/* Decide a primeira tela conforme o login */}
        <Stack.Screen name="index" />

        {/* Rotas públicas */}
        <Stack.Protected guard={!loggedIn}>
          <Stack.Screen name="boas-vindas" />
          <Stack.Screen name="login" />
          <Stack.Screen name="cadastro" />
        </Stack.Protected>

        {/* Rotas que exigem login */}
        <Stack.Protected guard={loggedIn}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="novo-reporte" />
          <Stack.Screen name="reporte/[id]" />
          <Stack.Screen name="notificacoes" />
          <Stack.Screen name="configuracoes" />
          <Stack.Screen name="ajuda" />
          <Stack.Screen name="sobre" />
        </Stack.Protected>
      </Stack>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, backgroundColor: colors.navyDeep, alignItems: 'center', justifyContent: 'center' },
});
