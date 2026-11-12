/** Bottom Tab Navigation: Início, Mapa, Reportes, Perfil. */
import type { ComponentProps } from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Platform, type ColorValue } from 'react-native';

import { colors } from '@/constants/theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

interface TabIconProps {
  active: IconName;
  inactive: IconName;
  color: ColorValue;
  focused: boolean;
}

/** Ícone preenchido quando a aba está ativa e contornado quando não está. */
function TabIcon({ active, inactive, color, focused }: TabIconProps) {
  return <Ionicons name={focused ? active : inactive} size={24} color={typeof color === 'string' ? color : undefined} />;
}

const tabIcon = (active: IconName, inactive: IconName) =>
  function Icon({ color, focused }: { color: ColorValue; focused: boolean }) {
    return <TabIcon active={active} inactive={inactive} color={color} focused={focused} />;
  };

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#4B5563',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '500', lineHeight: 16 },
        tabBarStyle: {
          borderTopColor: colors.border,
          backgroundColor: colors.white,
          // Na web a barra padrão (48px) corta o rótulo: o item precisa de ícone 28 + rótulo 16
          // + padding 10 = 54px. No celular a altura vem da safe area, então não fixamos.
          ...(Platform.OS === 'web' ? { height: 66, paddingTop: 4, paddingBottom: 6 } : null),
        },
      }}
    >
      <Tabs.Screen name="inicio" options={{ title: 'Início', tabBarIcon: tabIcon('home', 'home-outline') }} />
      <Tabs.Screen name="mapa" options={{ title: 'Mapa', tabBarIcon: tabIcon('location', 'location-outline') }} />
      <Tabs.Screen name="reportes" options={{ title: 'Reportes', tabBarIcon: tabIcon('list', 'list-outline') }} />
      <Tabs.Screen name="perfil" options={{ title: 'Perfil', tabBarIcon: tabIcon('person', 'person-outline') }} />
    </Tabs>
  );
}
