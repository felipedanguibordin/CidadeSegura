/** Item da lista de notificações (ícone por tipo, título, mensagem e tempo). */
import type { ComponentProps } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, font } from '@/constants/theme';
import type { AppNotification, NotificationKind } from '@/types';
import { timeAgo } from '@/utils/date';
import { Card } from './Card';

const ICONS: Record<NotificationKind, { name: ComponentProps<typeof Ionicons>['name']; color: string }> = {
  update: { name: 'information-circle-outline', color: colors.primary },
  created: { name: 'megaphone-outline', color: colors.primary },
  resolved: { name: 'checkmark-circle', color: colors.success },
  welcome: { name: 'information-circle', color: colors.primary },
};

interface NotificationItemProps {
  notification: AppNotification;
  onPress: () => void;
}

export function NotificationItem({ notification, onPress }: NotificationItemProps) {
  const icon = ICONS[notification.kind];
  return (
    <Card onPress={onPress} style={styles.card} accessibilityLabel={`${notification.title}. ${notification.message}`}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon.name} size={30} color={icon.color} />
      </View>
      <View style={styles.body}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {notification.title}
          </Text>
          <Text style={styles.time}>{timeAgo(notification.createdAt)}</Text>
        </View>
        <View style={styles.header}>
          <Text style={styles.message}>{notification.message}</Text>
          {notification.reportId && <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />}
        </View>
      </View>
      {!notification.read && <View style={styles.unread} accessibilityLabel="Não lida" />}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', padding: 14, gap: 12 },
  iconWrap: { paddingTop: 2 },
  body: { flex: 1, gap: 4 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { flex: 1, fontSize: font.size.md, fontWeight: font.weight.bold, color: colors.text },
  time: { fontSize: font.size.xs, color: colors.textSecondary },
  message: { flex: 1, fontSize: font.size.sm, color: colors.textSecondary, lineHeight: 18 },
  unread: {
    position: 'absolute',
    top: 10,
    left: 10,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
});
