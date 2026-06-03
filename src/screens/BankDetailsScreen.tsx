import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../store/authStore';
import { ButtonPrimary, InputField, Header } from '../components';
import { colors, radius, spacing, typography } from '../theme';

const BANKS = ['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Kotak Mahindra', 'IndusInd Bank'];

export const BankDetailsScreen = () => {
  const { setAuthenticated, setOnboardingCompleted, setField, bankName, accountNumber } = useAuthStore();
  
  const [localBank, setLocalBank] = useState(bankName || '');
  const [accountNo, setAccountNo] = useState(accountNumber || '');
  const [confirmAccountNo, setConfirmAccountNo] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [showBankDropdown, setShowBankDropdown] = useState(false);

  const isFormValid = () => {
    if (!localBank) return false;
    if (accountNo.length < 6) return false;
    if (accountNo.trim() !== confirmAccountNo.trim()) return false;
    
    const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
    if (!ifscRegex.test(ifsc)) return false;
    
    return true;
  };

  const handleFinish = () => {
    if (!isFormValid()) return;
    
    setField({ bankName: localBank, accountNumber: accountNo.trim() });
    setAuthenticated(true);
    setOnboardingCompleted(true);
  };

  const selectBank = (bank: string) => {
    setLocalBank(bank);
    setShowBankDropdown(false);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAwareScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
      >
        <Header title="Bank Details" showBack={true} />
        <View style={styles.header}>
          <Text style={styles.title}>Payout Account</Text>
          <Text style={styles.subtitle}>Enter your bank details to receive weekly payouts</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Select Bank</Text>
          <TouchableOpacity 
            style={styles.dropdownButton}
            onPress={() => setShowBankDropdown(!showBankDropdown)}
          >
            <Text style={[styles.dropdownText, !localBank && { color: colors.text.secondary }]}>
              {localBank || 'Choose your bank'}
            </Text>
            <Ionicons name={showBankDropdown ? "chevron-up" : "chevron-down"} size={20} color={colors.text.secondary} />
          </TouchableOpacity>

          {showBankDropdown && (
            <View style={styles.dropdownList}>
              {BANKS.map((bank) => (
                <TouchableOpacity key={bank} style={styles.dropdownItem} onPress={() => selectBank(bank)}>
                  <Text style={styles.dropdownItemText}>{bank}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <InputField
            label="Account Number"
            placeholder="Enter Account Number"
            keyboardType="number-pad"
            value={accountNo}
            onChangeText={setAccountNo}
          />
          <InputField
            label="Confirm Account Number"
            placeholder="Re-enter Account Number"
            keyboardType="number-pad"
            value={confirmAccountNo}
            onChangeText={setConfirmAccountNo}
            error={
              confirmAccountNo.length > 0 && accountNo.trim() !== confirmAccountNo.trim() 
                ? 'Account numbers do not match' 
                : undefined
            }
          />
          <InputField
            label="IFSC Code"
            placeholder="e.g. HDFC0001234"
            autoCapitalize="characters"
            maxLength={11}
            value={ifsc}
            onChangeText={(text) => setIfsc(text.toUpperCase())}
          />
          <ButtonPrimary 
            title="Finish Setup" 
            onPress={handleFinish} 
            disabled={!isFormValid()}
            style={styles.button} 
          />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1, padding: spacing.xl },
  header: { marginBottom: spacing.xl, marginTop: spacing.md },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xxl, fontFamily: typography.fontFamily.bold, marginBottom: spacing.sm },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular },
  form: { marginTop: spacing.md },
  label: { color: colors.text.primary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.semiBold, marginBottom: spacing.xs },
  dropdownButton: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.md },
  dropdownText: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium },
  dropdownList: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, marginBottom: spacing.md, marginTop: -spacing.sm, overflow: 'hidden' },
  dropdownItem: { padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  dropdownItemText: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium },
  button: { marginTop: spacing.xl },
});
