import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../components';
import { colors, spacing, typography } from '../theme';

export const PrivacyScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Privacy Policy" showBack={true} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Data Collection</Text>
        <Text style={styles.paragraph}>We collect your Aadhaar, PAN, and Bank details purely for KYC and payout purposes. Your data is encrypted and securely stored.</Text>
        
        <Text style={styles.heading}>Camera & Location</Text>
        <Text style={styles.paragraph}>We require live camera access to verify your identity via a selfie every time you go online to prevent fraud. Location is used to verify hub proximity.</Text>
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
