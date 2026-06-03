import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import alertsData from '../data/alerts.json';

interface AlertsState {
  readAlertIds: string[];
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  getUnreadCount: () => number;
}

export const useAlertsStore = create<AlertsState>()(
  persist(
    (set, get) => ({
      readAlertIds: [],
      markAsRead: (id: string) => set((state) => {
        if (!state.readAlertIds.includes(id)) {
          return { readAlertIds: [...state.readAlertIds, id] };
        }
        return state;
      }),
      markAllAsRead: () => set({ readAlertIds: alertsData.map(a => a.id) }),
      getUnreadCount: () => {
        const { readAlertIds } = get();
        return alertsData.filter(a => !readAlertIds.includes(a.id)).length;
      },
    }),
    {
      name: 'alerts-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
