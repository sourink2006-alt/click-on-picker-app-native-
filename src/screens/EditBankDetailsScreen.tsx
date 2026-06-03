import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useAuthStore } from '../store/authStore';
import { ButtonPrimary, InputField, Header } from '../components';
import { colors, spacing } from '../theme';
import { useNavigation } from '@react-navigation/native';

export const EditBankDetailsScreen = () => {
  const navigation = useNavigation();
  const { bankName, accountNumber, ifscCode, setField } = useAuthStore();

  const [localBank, setLocalBank] = useState(bankName || '');
  const [accountNo, setAccountNo] = useState(accountNumber || '');
  const [confirmAccountNo, setConfirmAccountNo] = useState(accountNumber || '');
  const [ifsc, setIfsc] = useState(ifscCode || '');

  const isFormValid = () => {
    if (!localBank || accountNo.length < 6 || accountNo.trim() !== confirmAccountNo.trim()) return false;
    const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
    return ifscRegex.test(ifsc);
  };

  const handleSave = () => {
    if (!isFormValid()) return;
    setField({ bankName: localBank, accountNumber: accountNo.trim(), ifscCode: ifsc });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAwareScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        <Header title="Bank Details" showBack={true} />
        <View style={styles.form}>
          <InputField label="Bank Name" placeholder="e.g. HDFC Bank" value={localBank} onChangeText={setLocalBank} />
          <InputField label="Account Number" placeholder="Enter Account Number" keyboardType="number-pad" value={accountNo} onChangeText={setAccountNo} />
          <InputField label="Confirm Account Number" placeholder="Re-enter Account Number" keyboardType="number-pad" value={confirmAccountNo} onChangeText={setConfirmAccountNo} error={confirmAccountNo.length > 0 && accountNo.trim() !== confirmAccountNo.trim() ? 'Account numbers do not match' : undefined} />
          <InputField label="IFSC Code" placeholder="e.g. HDFC0001234" autoCapitalize="characters" maxLength={11} value={ifsc} onChangeText={(text) => setIfsc(text.toUpperCase())} />
          <ButtonPrimary title="Save Bank Details" onPress={handleSave} disabled={!isFormValid()} style={styles.button} />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1, padding: spacing.xl },
  form: { marginTop: spacing.md },
  button: { marginTop: spacing.xl },
});
