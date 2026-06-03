import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainStackParamList } from '../types/navigation';
import { BottomTabs } from './BottomTabs';
import { OrderDetailsScreen } from '../screens/OrderDetailsScreen';
import { PickingScreen } from '../screens/PickingScreen';
import { PackingScreen } from '../screens/PackingScreen';
import { OrderCompletionScreen } from '../screens/OrderCompletionScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { LiveSelfieVerificationScreen } from '../screens/LiveSelfieVerificationScreen';
import { QRScannerScreen } from '../screens/QRScannerScreen';
import { EditProfileScreen } from '../screens/EditProfileScreen';
import { AlertDetailsScreen } from '../screens/AlertDetailsScreen';
import { TermsScreen } from '../screens/TermsScreen';
import { PrivacyScreen } from '../screens/PrivacyScreen';
import { EditBankDetailsScreen } from '../screens/EditBankDetailsScreen';
import { LanguageSelectionScreen } from '../screens/LanguageSelectionScreen';
import { HelpSupportScreen } from '../screens/HelpSupportScreen';
import { TutorialVideosScreen } from '../screens/TutorialVideosScreen';
import { ColdBagVerificationScreen } from '../screens/ColdBagVerificationScreen';
import { EarningsBreakdownScreen } from '../screens/EarningsBreakdownScreen';

const Stack = createNativeStackNavigator<MainStackParamList>();

export const MainStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={BottomTabs} />
      <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
      <Stack.Screen name="PickingScreen" component={PickingScreen} />
      <Stack.Screen name="PackingScreen" component={PackingScreen} />
      <Stack.Screen name="OrderCompletionScreen" component={OrderCompletionScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="ColdBagVerification" component={ColdBagVerificationScreen} />
      <Stack.Screen name="LiveSelfieVerification" component={LiveSelfieVerificationScreen} />
      <Stack.Screen name="QRScanner" component={QRScannerScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="AlertDetails" component={AlertDetailsScreen} />
      <Stack.Screen name="Terms" component={TermsScreen} />
      <Stack.Screen name="Privacy" component={PrivacyScreen} />
      <Stack.Screen name="EditBankDetails" component={EditBankDetailsScreen} />
      <Stack.Screen name="LanguageSelection" component={LanguageSelectionScreen} />
      <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
      <Stack.Screen name="TutorialVideos" component={TutorialVideosScreen} />
      <Stack.Screen name="EarningsBreakdown" component={EarningsBreakdownScreen} />
    </Stack.Navigator>
  );
};
