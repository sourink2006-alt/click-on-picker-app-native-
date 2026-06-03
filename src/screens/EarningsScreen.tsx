import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useEarningsStore } from '../store/earningsStore';
import { colors, radius, shadows, spacing, typography } from '../theme';

export const EarningsScreen = () => {
  const { today, weekly, history } = useEarningsStore();
  
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Earnings</Text>
      </View>
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Today's Earnings */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Today's Earnings</Text>
          <Text style={styles.amount}>₹{today.totalEarnings}</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Ionicons name="cube-outline" size={20} color={colors.text.secondary} />
              <Text style={styles.statValue}>{today.ordersCompleted} Orders</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="time-outline" size={20} color={colors.text.secondary} />
              <Text style={styles.statValue}>{today.timeOnline}</Text>
            </View>
          </View>
        </View>

        {/* Weekly Earnings */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>This Week</Text>
          <Text style={styles.amount}>₹{weekly.totalEarnings}</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Ionicons name="cube-outline" size={20} color={colors.text.secondary} />
              <Text style={styles.statValue}>{weekly.ordersCompleted} Orders</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="time-outline" size={20} color={colors.text.secondary} />
              <Text style={styles.statValue}>{weekly.timeOnline}</Text>
            </View>
          </View>
        </View>

        {/* Breakdown */}
        <Text style={styles.sectionTitle}>Recent History</Text>
        {history.length > 0 ? history.map((day, index) => (
          <View key={index} style={styles.historyRow}>
            <View>
              <Text style={styles.historyDate}>{day.date}</Text>
              <Text style={styles.historyOrders}>{day.id}</Text>
            </View>
            <Text style={styles.historyEarnings}>+₹{day.amount}</Text>
          </View>
        )) : (
          <Text style={{color: colors.text.secondary, marginTop: spacing.md}}>No recent history</Text>
        )}

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.lg, paddingBottom: spacing.md },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xxl, fontFamily: typography.fontFamily.bold },
  scrollContent: { padding: spacing.lg, paddingBottom: 100 },
  card: { backgroundColor: colors.primary, borderRadius: radius.card, padding: spacing.xl, marginBottom: spacing.lg, ...shadows.md },
  cardTitle: { color: colors.background, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium, opacity: 0.8 },
  amount: { color: colors.background, fontSize: 40, fontFamily: typography.fontFamily.bold, marginVertical: spacing.sm },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.md, borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.1)', paddingTop: spacing.md },
  statItem: { flexDirection: 'row', alignItems: 'center' },
  statValue: { color: colors.background, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.semiBold, marginLeft: spacing.xs },
  sectionTitle: { color: colors.text.primary, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.semiBold, marginTop: spacing.lg, marginBottom: spacing.md },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.card, padding: spacing.lg, borderRadius: radius.md, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  historyDate: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold },
  historyOrders: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, marginTop: 4 },
  historyEarnings: { color: colors.primary, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold },
});
