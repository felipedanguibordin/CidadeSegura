/** Preferências do usuário (tela Configurações), salvas no AsyncStorage. */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface SettingsState {
  pushNotifications: boolean;
  emailUpdates: boolean;
  shareLocation: boolean;
  toggle: (key: 'pushNotifications' | 'emailUpdates' | 'shareLocation') => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      pushNotifications: true,
      emailUpdates: false,
      shareLocation: true,
      toggle: (key) => set({ [key]: !get()[key] } as Partial<SettingsState>),
    }),
    {
      name: '@cidadesegura/settings',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
