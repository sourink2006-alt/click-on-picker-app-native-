import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthStack } from './AuthStack';
import { MainStack } from './MainStack';
import { useAuthStore } from '../store/authStore';

export const RootNavigator = () => {
  const { isAuthenticated, isOnboardingCompleted } = useAuthStore();

  return (
    <NavigationContainer>
      {/* If authenticated and onboarded, go to MainStack, else go to AuthStack */}
      {isAuthenticated && isOnboardingCompleted ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};
