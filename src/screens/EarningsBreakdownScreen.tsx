import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Header } from '../components';
import { useEarningsStore } from '../store/earningsStore';
import { colors, radius, spacing, typography } from '../theme';

export const EarningsBreakdownScreen = () => {
  const { today, weekly, history } = useEarningsStore();
  const [tab, setTab] = useState<'today'|'weekly'>('today');
  const insets = useSafeAreaInsets();

  const earnings = tab === 'today' ? today : weekly;
  
  const renderHeader = () => (
    <>
      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total Earnings</Text>
        <Text style={styles.totalValue}>₹{earnings.totalEarnings}</Text>
        <Text style={styles.totalSub}>from {earnings.ordersCompleted} completed orders</Text>
      </View>

      {tab === 'today' && (
        <View style={styles.breakdownCard}>
          <Text style={styles.sectionTitle}>Breakdown</Text>
          <View style={styles.row}><Text style={styles.label}>Base Pay</Text><Text style={styles.value}>₹{today.basePay}</Text></View>
          <View style={styles.divider} />
          <View style={styles.row}><Text style={styles.label}>Incentives</Text><Text style={styles.value}>₹{today.incentives}</Text></View>
          <View style={styles.divider} />
          <View style={styles.row}><Text style={styles.label}>Bonuses</Text><Text style={styles.value}>₹{today.bonuses}</Text></View>
          <View style={styles.divider} />
          <View style={styles.row}><Text style={styles.label}>Penalties</Text><Text style={[styles.value, {color: colors.status.error}]}>-₹{today.penalties}</Text></View>
        </View>
      )}

      <Text style={styles.sectionTitle}>Recent Orders</Text>
    </>
  );

  const renderHistoryItem = ({ item, index }: { item: any, index: number }) => {
    const time = new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const isFirst = index === 0;
    const isLast = index === history.length - 1;
    
    return (
      <View style={[
        styles.historyRowWrap,
        isFirst && styles.historyRowFirst,
        isLast && styles.historyRowLast,
        history.length === 1 && styles.historyRowSingle
      ]}>
        <View style={styles.historyRow}>
          <View>
            <Text style={styles.historyId}>{item.id}</Text>
            <Text style={styles.historyTime}>{time}</Text>
          </View>
          <Text style={styles.historyAmount}>+₹{item.amount}</Text>
        </View>
        {!isLast && <View style={styles.divider} />}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="Earnings Breakdown" showBack={true} />
      
      <View style={styles.tabs}>
        <TouchableOpacity style={[styles.tab, tab === 'today' && styles.tabActive]} onPress={() => setTab('today')}>
          <Text style={[styles.tabText, tab === 'today' && styles.tabTextActive]}>Today</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, tab === 'weekly' && styles.tabActive]} onPress={() => setTab('weekly')}>
          <Text style={[styles.tabText, tab === 'weekly' && styles.tabTextActive]}>Weekly</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={renderHistoryItem}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={<Text style={styles.emptyText}>No orders completed yet.</Text>}
        contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom + 90, 110) }]}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.xl, paddingBottom: 100 },
  tabs: { flexDirection: 'row', paddingHorizontal: spacing.xl, marginBottom: spacing.lg },
  tab: { flex: 1, alignItems: 'center', paddingVertical: spacing.md, borderBottomWidth: 2, borderColor: colors.border },
  tabActive: { borderColor: colors.primary },
  tabText: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold },
  tabTextActive: { color: colors.primary, fontFamily: typography.fontFamily.bold },
  totalCard: { backgroundColor: colors.primary, borderRadius: radius.card, padding: spacing.xl, alignItems: 'center', marginBottom: spacing.xl },
  totalLabel: { color: colors.background, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold, marginBottom: spacing.sm },
  totalValue: { color: colors.background, fontSize: 40, fontFamily: typography.fontFamily.bold, marginBottom: spacing.xs },
  totalSub: { color: 'rgba(25,25,25,0.8)', fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.medium },
  breakdownCard: { backgroundColor: colors.card, borderRadius: radius.card, padding: spacing.xl, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.xl },
  historyRowWrap: { backgroundColor: colors.card, paddingHorizontal: spacing.xl, borderWidth: 1, borderColor: colors.border, borderTopWidth: 0, borderBottomWidth: 0 },
  historyRowFirst: { borderTopLeftRadius: radius.card, borderTopRightRadius: radius.card, borderTopWidth: 1, paddingTop: spacing.xl },
  historyRowLast: { borderBottomLeftRadius: radius.card, borderBottomRightRadius: radius.card, borderBottomWidth: 1, paddingBottom: spacing.xl },
  historyRowSingle: { borderTopWidth: 1, borderBottomWidth: 1, paddingTop: spacing.xl, paddingBottom: spacing.xl, borderRadius: radius.card },
  sectionTitle: { color: colors.text.primary, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold, marginBottom: spacing.lg },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm },
  label: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular },
  value: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.bold },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.xs },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.md },
  historyId: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold, marginBottom: 2 },
  historyTime: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular },
  historyAmount: { color: colors.primary, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold },
  emptyText: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, fontStyle: 'italic' }
});
