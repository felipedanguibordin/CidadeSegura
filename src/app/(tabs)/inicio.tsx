/** Home: saudação, atalhos e "Últimos Reportes". */
import { ImageBackground, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState, ReportCard, ShortcutCard } from '@/components';
import { images } from '@/constants/images';
import { colors, font } from '@/constants/theme';
import { useAuthStore } from '@/store/authStore';
import { useUnreadCount } from '@/store/notificationStore';
import { useReportStore } from '@/store/reportStore';
import { firstName } from '@/utils/id';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const user = useAuthStore((s) => s.user);
  const reports = useReportStore((s) => s.reports);
  const loading = useReportStore((s) => s.loading);
  const load = useReportStore((s) => s.load);
  const unread = useUnreadCount();

  const latest = reports.slice(0, 3);

  return (
    <View style={styles.flex}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.flex}
        contentContainerStyle={{ paddingBottom: 24 }}
        refreshControl={<RefreshControl refreshing={loading && reports.length > 0} onRefresh={load} tintColor={colors.white} />}
      >
        {/* Cabeçalho com foto da cidade */}
        <ImageBackground
          source={images.cityNight}
          style={[styles.hero, { paddingTop: insets.top + 18 }]}
          imageStyle={styles.heroImage}
          resizeMode="cover"
        >
          <LinearGradient
            colors={['rgba(20,33,75,0.92)', 'rgba(20,33,75,0.55)', 'rgba(20,33,75,0.25)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroRow}>
            <View style={styles.heroText}>
              <Text style={styles.greeting}>Olá, {firstName(user?.name ?? '')}!</Text>
              <Text style={styles.subtitle}>Vamos deixar nossa cidade{'\n'}melhor juntos?</Text>
            </View>
            <Pressable
              onPress={() => router.push('/notificacoes')}
              hitSlop={12}
              accessibilityRole="button"
              accessibilityLabel={`Notificações${unread ? `, ${unread} não lidas` : ''}`}
            >
              <Ionicons name="notifications" size={26} color={colors.white} />
              {unread > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{unread > 9 ? '9+' : unread}</Text>
                </View>
              )}
            </Pressable>
          </View>
        </ImageBackground>

        {/* Folha branca sobreposta ao cabeçalho */}
        <View style={styles.sheet}>
          <View style={styles.grid}>
            <View style={styles.gridRow}>
              <ShortcutCard icon="megaphone" label={'Novo\nReporte'} onPress={() => router.push('/novo-reporte')} />
              <ShortcutCard icon="location" label={'Ver no\nMapa'} onPress={() => router.navigate('/mapa')} />
            </View>
            <View style={styles.gridRow}>
              <ShortcutCard icon="document-text" label={'Meus\nReportes'} onPress={() => router.navigate('/reportes')} />
              <ShortcutCard icon="information-circle" label={'Sobre o\nApp'} onPress={() => router.push('/sobre')} />
            </View>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Últimos Reportes</Text>
            <Link href="/reportes" style={styles.seeAll}>
              Ver todos →
            </Link>
          </View>

          <View style={styles.list}>
            {latest.map((r) => (
              <ReportCard key={r.id} report={r} />
            ))}
            {!loading && latest.length === 0 && (
              <EmptyState
                icon="megaphone-outline"
                title="Nenhum reporte ainda"
                message="Seja o primeiro a reportar um problema na sua região."
                actionLabel="Novo Reporte"
                onAction={() => router.push('/novo-reporte')}
              />
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.white },
  hero: { paddingHorizontal: 20, paddingBottom: 56, backgroundColor: colors.navyDark, minHeight: 200 },
  // Tamanho explícito: necessário para o "cover" funcionar também na web.
  heroImage: { width: '100%', height: '100%' },
  heroRow: { flexDirection: 'row', alignItems: 'flex-start' },
  heroText: { flex: 1 },
  greeting: { color: colors.white, fontSize: font.size.xxl, fontWeight: font.weight.bold },
  subtitle: { color: colors.white, fontSize: font.size.md + 1, marginTop: 6, lineHeight: 22, opacity: 0.95 },
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.navyDark,
  },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: font.weight.bold },
  sheet: {
    marginTop: -28,
    backgroundColor: colors.white,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 16,
    paddingTop: 18,
  },
  grid: { gap: 12 },
  gridRow: { flexDirection: 'row', gap: 12 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: font.size.lg + 1, fontWeight: font.weight.bold, color: colors.text },
  seeAll: { color: colors.primary, fontSize: font.size.sm, fontWeight: font.weight.medium },
  list: { gap: 12 },
});
