import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import { Header } from '../components';
import { colors, radius, spacing, typography } from '../theme';
import { Ionicons } from '@expo/vector-icons';
import alertsData from '../data/alerts.json';

export const AlertDetailsScreen = () => {
  const route = useRoute<any>();
  const alertId = route.params?.id;
  const alert = alertsData.find((a) => a.id === alertId);

  if (!alert) return null;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Alert Details" showBack={true} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.iconContainer}>
          <Ionicons 
            name={alert.type === 'surge' ? 'trending-up' : alert.type === 'success' ? 'checkmark-circle' : 'information-circle'} 
            size={48} 
            color={alert.type === 'surge' ? colors.primary : alert.type === 'success' ? colors.status.success : colors.status.info} 
          />
        </View>
        <Text style={styles.title}>{alert.title}</Text>
        <View style={styles.timeContainer}>
          <Ionicons name="time-outline" size={16} color={colors.text.secondary} />
          <Text style={styles.date}>{new Date(alert.createdAt).toLocaleString()}</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.message}>{alert.message}</Text>
          {alert.type === 'surge' && (
            <Text style={styles.extraInfo}>
              Surge pricing is active in your hub right now. Completing orders in the next 2 hours will guarantee an additional ₹15 per order. Go online and start picking!
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  scrollContent: { padding: spacing.xl, alignItems: 'center' },
  iconContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.05)', justifyContent: 'center', alignItems: 'center', marginBottom: spacing.lg, borderWidth: 1, borderColor: colors.border },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xl, fontFamily: typography.fontFamily.bold, textAlign: 'center', marginBottom: spacing.xs },
  timeContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xl },
  date: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, marginLeft: 4 },
  card: { backgroundColor: colors.card, padding: spacing.lg, borderRadius: radius.card, borderWidth: 1, borderColor: colors.border, width: '100%' },
  message: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium, lineHeight: 24 },
  extraInfo: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, lineHeight: 22, marginTop: spacing.md },
});
