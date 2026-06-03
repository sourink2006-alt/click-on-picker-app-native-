import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/navigation';
import { useAuthStore } from '../store/authStore';
import { ButtonPrimary, Header, OTPInput } from '../components';
import { colors, spacing, typography } from '../theme';

type AadhaarOTPNavProp = NativeStackNavigationProp<AuthStackParamList, 'AadhaarOTP'>;

export const AadhaarOTPScreen = () => {
  const navigation = useNavigation<AadhaarOTPNavProp>();
  const setRegistrationStep = useAuthStore((state) => state.setRegistrationStep);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleVerify = () => {
    if (otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }
    setRegistrationStep(8);
    navigation.navigate('PANUpload');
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
          <Text style={styles.title}>Aadhaar OTP</Text>
          <Text style={styles.subtitle}>Enter the 6-digit OTP sent to your Aadhaar linked mobile number</Text>
        </View>

          <View style={styles.form}>
            <OTPInput length={6} value={otp} onChange={(val) => { setOtp(val); if (error) setError(''); }} />
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TouchableOpacity style={styles.resendContainer}>
              <Text style={styles.resendText}>Didn't receive code? </Text>
              <Text style={styles.resendAction}>Resend OTP</Text>
            </TouchableOpacity>

            <ButtonPrimary title="Verify & Continue" onPress={handleVerify} style={styles.button} />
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
  errorText: { color: colors.status.error, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.medium, marginTop: spacing.sm, textAlign: 'center' },
  resendContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing.xl, marginBottom: spacing.xxl },
  resendText: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.medium },
  resendAction: { color: colors.primary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.semiBold },
  button: { marginTop: spacing.xl },
});
