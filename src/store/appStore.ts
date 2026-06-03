import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AppState {
  isOnline: boolean;
  isSelfieVerified: boolean;
  setOnline: (status: boolean) => void;
  setSelfieVerified: (status: boolean) => void;
  toggleOnlineStatus: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isOnline: false,
      isSelfieVerified: false,
      setOnline: (status) => set({ isOnline: status, isSelfieVerified: status ? true : false }),
      setSelfieVerified: (status) => set({ isSelfieVerified: status }),
      toggleOnlineStatus: () => set((state) => {
        if (state.isOnline) {
          // Going offline: clear both flags
          return { isOnline: false, isSelfieVerified: false };
        }
        // Going online is exclusively handled by LiveSelfieVerificationScreen
        // via DashboardScreen — never set isOnline=true directly from here.
        return {};
      }),
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
