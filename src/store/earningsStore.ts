import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEV_MODE } from '../config/env';

export interface EarningsState {
  today: {
    totalEarnings: number;
    ordersCompleted: number;
    timeOnline: string;
    basePay: number;
    incentives: number;
    bonuses: number;
    penalties: number;
  };
  weekly: {
    totalEarnings: number;
    ordersCompleted: number;
    timeOnline: string;
  };
  history: Array<{ id: string; date: string; amount: number }>;
  addEarnings: (amount: number, orderId: string) => void;
  incrementCompletedOrders: () => void;
}

export const useEarningsStore = create<EarningsState>()(
  persist(
    (set) => ({
      today: DEV_MODE ? {
        totalEarnings: 122,
        ordersCompleted: 3,
        timeOnline: '2h 15m',
        basePay: 122,
        incentives: 0,
        bonuses: 0,
        penalties: 0,
      } : {
        totalEarnings: 0,
        ordersCompleted: 0,
        timeOnline: '0h 0m',
        basePay: 0,
        incentives: 0,
        bonuses: 0,
        penalties: 0,
      },
      weekly: DEV_MODE ? {
        totalEarnings: 122,
        ordersCompleted: 3,
        timeOnline: '2h 15m',
      } : {
        totalEarnings: 0,
        ordersCompleted: 0,
        timeOnline: '0h 0m',
      },
      history: DEV_MODE ? [
        { id: 'ORD-7842', date: new Date().toISOString(), amount: 42 },
        { id: 'ORD-7839', date: new Date(Date.now() - 3600000).toISOString(), amount: 35 },
        { id: 'ORD-7835', date: new Date(Date.now() - 7200000).toISOString(), amount: 45 }
      ] : [],
      addEarnings: (amount: number, orderId: string) => set((state) => ({
        today: {
          ...state.today,
          totalEarnings: state.today.totalEarnings + amount,
          basePay: state.today.basePay + amount,
        },
        weekly: {
          ...state.weekly,
          totalEarnings: state.weekly.totalEarnings + amount,
        },
        history: [{ id: orderId, date: new Date().toISOString(), amount }, ...state.history]
      })),
      incrementCompletedOrders: () => set((state) => ({
        today: {
          ...state.today,
          ordersCompleted: state.today.ordersCompleted + 1,
        },
        weekly: {
          ...state.weekly,
          ordersCompleted: state.weekly.ordersCompleted + 1,
        }
      })),
    }),
    {
      name: 'earnings-storage',
      storage: createJSONStorage(() => AsyncStorage),
      version: 2,
      migrate: (persistedState, version) => {
        if (version === 0 || version === 1) return undefined;
        return persistedState as EarningsState;
      },
    }
  )
);
