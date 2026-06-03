import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

type AuthData = Omit<AuthState, 'setPhone' | 'setRegistrationStep' | 'setAuthenticated' | 
  'setOnboardingCompleted' | 'setField' | 'setProfilePhotoUri' | 
  'setSelfieVerificationPhotoUri' | 'setLanguage' | 'logout'>;

interface AuthState {
  isAuthenticated: boolean;
  isOnboardingCompleted: boolean;
  phone: string | null;
  registrationStep: number;
  fullName: string;
  dob: string;
  gender: string;
  email: string;
  cityId: string;
  hubId: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  profilePhotoUri: string | null;
  selfieVerificationPhotoUri: string | null;
  language: string;
  setPhone: (phone: string) => void;
  setRegistrationStep: (step: number) => void;
  setAuthenticated: (status: boolean) => void;
  setOnboardingCompleted: (status: boolean) => void;
  setField: (field: Partial<AuthData>) => void;
  setProfilePhotoUri: (uri: string | null) => void;
  setSelfieVerificationPhotoUri: (uri: string | null) => void;
  setLanguage: (lang: string) => void;
  logout: () => void;
}

const customSecureStorage = {
  getItem: async (name: string) => {
    const raw = await AsyncStorage.getItem(name);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      const phone = await SecureStore.getItemAsync(`${name}-phone`);
      const accountNumber = await SecureStore.getItemAsync(`${name}-accountNumber`);
      const ifscCode = await SecureStore.getItemAsync(`${name}-ifscCode`);
      
      if (parsed.state) {
        if (phone) parsed.state.phone = phone;
        if (accountNumber) parsed.state.accountNumber = accountNumber;
        if (ifscCode) parsed.state.ifscCode = ifscCode;
      }
      return JSON.stringify(parsed);
    } catch (e) {
      return raw;
    }
  },
  setItem: async (name: string, value: string) => {
    const parsed = JSON.parse(value);
    const state = parsed.state || {};
    
    if (state.phone) await SecureStore.setItemAsync(`${name}-phone`, state.phone);
    else await SecureStore.deleteItemAsync(`${name}-phone`).catch(() => {});
    
    if (state.accountNumber) await SecureStore.setItemAsync(`${name}-accountNumber`, state.accountNumber);
    else await SecureStore.deleteItemAsync(`${name}-accountNumber`).catch(() => {});
    
    if (state.ifscCode) await SecureStore.setItemAsync(`${name}-ifscCode`, state.ifscCode);
    else await SecureStore.deleteItemAsync(`${name}-ifscCode`).catch(() => {});

    const stateCopy = { ...state };
    delete stateCopy.phone;
    delete stateCopy.accountNumber;
    delete stateCopy.ifscCode;
    parsed.state = stateCopy;
    
    await AsyncStorage.setItem(name, JSON.stringify(parsed));
  },
  removeItem: async (name: string) => {
    await AsyncStorage.removeItem(name);
    await SecureStore.deleteItemAsync(`${name}-phone`).catch(() => {});
    await SecureStore.deleteItemAsync(`${name}-accountNumber`).catch(() => {});
    await SecureStore.deleteItemAsync(`${name}-ifscCode`).catch(() => {});
  }
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      isOnboardingCompleted: false,
      phone: null,
      registrationStep: 1, // 1: Register, 2: OTP, 3: Personal, 4: City, 5: Hub...
      fullName: '',
      dob: '',
      gender: '',
      email: '',
      cityId: '',
      hubId: '',
      bankName: '',
      accountNumber: '',
      ifscCode: '',
      profilePhotoUri: null,
      selfieVerificationPhotoUri: null,
      language: 'English',
      setPhone: (phone) => set({ phone }),
      setRegistrationStep: (step) => set({ registrationStep: step }),
      setAuthenticated: (status) => set({ isAuthenticated: status }),
      setOnboardingCompleted: (status) => set({ isOnboardingCompleted: status }),
      setField: (field) => set((state) => ({ ...state, ...field })),
      setProfilePhotoUri: (uri) => set({ profilePhotoUri: uri }),
      setSelfieVerificationPhotoUri: (uri) => set({ selfieVerificationPhotoUri: uri }),
      setLanguage: (lang) => set({ language: lang }),
      logout: () => set({ 
        isAuthenticated: false, isOnboardingCompleted: false, phone: null, 
        registrationStep: 1, fullName: '', dob: '', gender: '', email: '', 
        cityId: '', hubId: '', bankName: '', accountNumber: '', ifscCode: '',
        profilePhotoUri: null, selfieVerificationPhotoUri: null, language: 'English'
      }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => customSecureStorage),
    }
  )
);
