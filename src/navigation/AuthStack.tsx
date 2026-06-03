import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/navigation';
import { RegistrationScreen } from '../screens/RegistrationScreen';
import { OTPVerificationScreen } from '../screens/OTPVerificationScreen';
import { PermissionsScreen } from '../screens/PermissionsScreen';
import { PersonalDetailsScreen } from '../screens/PersonalDetailsScreen';
import { CitySelectionScreen } from '../screens/CitySelectionScreen';
import { HubSelectionScreen } from '../screens/HubSelectionScreen';
import { AadhaarVerificationScreen } from '../screens/AadhaarVerificationScreen';
import { AadhaarOTPScreen } from '../screens/AadhaarOTPScreen';
import { PANUploadScreen } from '../screens/PANUploadScreen';
import { PANCaptureScreen } from '../screens/PANCaptureScreen';
import { SelfieInstructionsScreen } from '../screens/SelfieInstructionsScreen';
import { SelfieCameraScreen } from '../screens/SelfieCameraScreen';
import { BankDetailsScreen } from '../screens/BankDetailsScreen';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Registration" component={RegistrationScreen} />
      <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
      <Stack.Screen name="Permissions" component={PermissionsScreen} />
      <Stack.Screen name="PersonalDetails" component={PersonalDetailsScreen} />
      <Stack.Screen name="CitySelection" component={CitySelectionScreen} />
      <Stack.Screen name="HubSelection" component={HubSelectionScreen} />
      <Stack.Screen name="AadhaarVerification" component={AadhaarVerificationScreen} />
      <Stack.Screen name="AadhaarOTP" component={AadhaarOTPScreen} />
      <Stack.Screen name="PANUpload" component={PANUploadScreen} />
      <Stack.Screen name="PANCapture" component={PANCaptureScreen} />
      <Stack.Screen name="SelfieInstructions" component={SelfieInstructionsScreen} />
      <Stack.Screen name="SelfieCamera" component={SelfieCameraScreen} />
      <Stack.Screen name="BankDetails" component={BankDetailsScreen} />
    </Stack.Navigator>
  );
};
