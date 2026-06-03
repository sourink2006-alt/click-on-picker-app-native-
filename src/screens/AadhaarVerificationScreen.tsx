import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/navigation';
import { useAuthStore } from '../store/authStore';
import { ButtonPrimary, InputField, Header } from '../components';
import { colors, spacing, typography } from '../theme';

type AadhaarNavProp = NativeStackNavigationProp<AuthStackParamList, 'AadhaarVerification'>;

export const AadhaarVerificationScreen = () => {
  const navigation = useNavigation<AadhaarNavProp>();
  const setRegistrationStep = useAuthStore((state) => state.setRegistrationStep);
  
  const [aadhaar, setAadhaar] = useState('');
  const [error, setError] = useState('');

  const handleContinue = () => {
    if (aadhaar.length !== 12) {
      setError('Please enter a valid 12-digit Aadhaar number');
      return;
    }
    setError('');
    setRegistrationStep(7);
    navigation.navigate('AadhaarOTP');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAwareScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
      >
        <Header title="KYC Verification" showBack={true} />
        <View style={styles.header}>
          <Text style={styles.title}>Verify Aadhaar</Text>
          <Text style={styles.subtitle}>Enter your 12-digit Aadhaar number to verify your identity</Text>
        </View>

        <View style={styles.form}>
          <InputField
            label="Aadhaar Number"
            placeholder="XXXX XXXX XXXX"
            keyboardType="number-pad"
            maxLength={14}
            value={aadhaar.replace(/\B(?=(\d{4})+(?!\d))/g, " ")}
            onChangeText={(text) => {
              const numeric = text.replace(/[^0-9]/g, '');
              setAadhaar(numeric.slice(0, 12));
              if (error) setError('');
            }}
            error={error}
          />
          <ButtonPrimary title="Send OTP" onPress={handleContinue} style={styles.button} />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1, padding: spacing.xl },
  header: { marginBottom: spacing.xxl, marginTop: spacing.md },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xxl, fontFamily: typography.fontFamily.bold, marginBottom: spacing.sm },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, lineHeight: typography.lineHeight.md },
  form: { marginTop: spacing.md },
  button: { marginTop: spacing.xxl },
});
