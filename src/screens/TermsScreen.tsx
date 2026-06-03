import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../components';
import { colors, spacing, typography } from '../theme';

export const TermsScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Terms of Service" showBack={true} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>1. Agreement</Text>
        <Text style={styles.paragraph}>By using the Click On Picker application, you agree to abide by these terms. You must complete KYC verification before picking orders.</Text>
        
        <Text style={styles.heading}>2. Obligations</Text>
        <Text style={styles.paragraph}>Pickers are required to scan orders accurately and ensure all items are packed correctly. Any discrepancies will impact your rating.</Text>
        
        <Text style={styles.heading}>3. Payouts</Text>
        <Text style={styles.paragraph}>Payouts are processed weekly directly to your verified bank account.</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.xl },
  heading: { color: colors.text.primary, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold, marginTop: spacing.md, marginBottom: spacing.xs },
  paragraph: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, lineHeight: 24, marginBottom: spacing.lg },
});
