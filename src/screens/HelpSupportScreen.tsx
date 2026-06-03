import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../components';
import { colors, radius, spacing, typography } from '../theme';

export const HelpSupportScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Help & Support" showBack={true} />
      <View style={styles.container}>
        <Text style={styles.title}>How can we help you?</Text>
        <Text style={styles.subtitle}>Get in touch with our support team for immediate assistance.</Text>

        <TouchableOpacity style={styles.card} onPress={() => Linking.openURL('tel:+911234567890')}>
          <View style={styles.iconContainer}>
            <Ionicons name="call" size={24} color={colors.primary} />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.cardTitle}>Call Support</Text>
            <Text style={styles.cardDesc}>Available 24/7</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.text.secondary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => Linking.openURL('mailto:support@app.com')}>
          <View style={styles.iconContainer}>
            <Ionicons name="mail" size={24} color={colors.primary} />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.cardTitle}>Email Support</Text>
            <Text style={styles.cardDesc}>Response within 2 hours</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={colors.text.secondary} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: spacing.xl },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xl, fontFamily: typography.fontFamily.bold, marginBottom: spacing.xs },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, marginBottom: spacing.xxl },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, padding: spacing.lg, borderRadius: radius.md, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  iconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(46, 235, 127, 0.1)', justifyContent: 'center', alignItems: 'center', marginRight: spacing.md },
  textContainer: { flex: 1 },
  cardTitle: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold },
  cardDesc: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, marginTop: 4 },
});
