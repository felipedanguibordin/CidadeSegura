/** Notificações: lista com ícones e tempo; lixeira limpa tudo. */
import { FlatList, Pressable, RefreshControl, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { EmptyState, NotificationItem, ScreenHeader } from '@/components';
import { colors } from '@/constants/theme';
import { useAuthStore } from '@/store/authStore';
import { useNotificationStore } from '@/store/notificationStore';
import type { AppNotification } from '@/types';
import { confirmDialog } from '@/utils/dialog';

export default function NotificationsScreen() {
  const userId = useAuthStore((s) => s.user?.id);
  const { items, loading, load, markAsRead, clearAll } = useNotificationStore();

  async function handleClear() {
    if (!userId || items.length === 0) return;
    const ok = await confirmDialog('Limpar notificações', 'Todas as notificações serão apagadas.', {
      confirmText: 'Limpar',
      destructive: true,
    });
    if (ok) clearAll(userId);
  }

  function handleOpen(n: AppNotification) {
    if (!n.read) markAsRead(n.id);
    if (n.reportId) router.push(`/reporte/${n.reportId}`);
  }

  return (
    <View style={styles.flex}>
      <StatusBar style="light" />
      <ScreenHeader
        title="Notificações"
        variant="dark"
        align="left"
        right={
          <Pressable onPress={handleClear} hitSlop={12} accessibilityRole="button" accessibilityLabel="Limpar notificações">
            <Ionicons name="trash-outline" size={24} color={colors.white} />
          </Pressable>
        }
      />
      <FlatList
        data={items}
        keyExtractor={(n) => n.id}
        renderItem={({ item }) => <NotificationItem notification={item} onPress={() => handleOpen(item)} />}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => { if (userId) load(userId); }} />}
        ListEmptyComponent={
          loading ? undefined : (
            <EmptyState
              icon="notifications-off-outline"
              title="Nenhuma notificação"
              message="Quando seus reportes forem atualizados, você verá os avisos aqui."
            />
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.surface },
  list: { padding: 12, gap: 10, flexGrow: 1 },
});
