import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../types/navigation';
import { useAppStore } from '../store/appStore';
import { useOrderStore } from '../store/orderStore';
import { OrderCard, ButtonPrimary } from '../components';
import { colors, radius, spacing, typography } from '../theme';

type OrdersScreenNavProp = NativeStackNavigationProp<MainStackParamList, 'MainTabs'>;

export const OrdersScreen = () => {
  const navigation = useNavigation<OrdersScreenNavProp>();
  const orders = useOrderStore((state) => state.orders);
  const { isOnline, isSelfieVerified } = useAppStore();
  const [filter, setFilter] = useState<'active' | 'completed'>('active');
  const insets = useSafeAreaInsets();

  const filteredOrders = orders.filter((o) => {
    if (filter === 'active') return ['assigned', 'accepted', 'picking', 'cold_bag_verification'].includes(o.status);
    return ['ready_for_delivery', 'completed'].includes(o.status);
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Orders</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity 
          style={[styles.tab, filter === 'active' && styles.activeTab]}
          onPress={() => setFilter('active')}
        >
          <Text style={[styles.tabText, filter === 'active' && styles.activeTabText]}>Active</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, filter === 'completed' && styles.activeTab]}
          onPress={() => setFilter('completed')}
        >
          <Text style={[styles.tabText, filter === 'completed' && styles.activeTabText]}>Completed</Text>
        </TouchableOpacity>
      </View>

      {filter === 'active' && (!isOnline || !isSelfieVerified) ? (
        <View style={styles.offlineContainer}>
          <Text style={styles.offlineTitle}>Active Orders Locked</Text>
          <Text style={styles.offlineSubtitle}>Go online and complete selfie verification to view active orders.</Text>
          <ButtonPrimary 
            title="Go to Dashboard" 
            onPress={() => (navigation as any).navigate('DashboardTab')} 
            style={styles.dashboardBtn}
          />
        </View>
      ) : (
        <FlatList
          data={filteredOrders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: Math.max(insets.bottom + 90, 110) }]}
        initialNumToRender={5}
        windowSize={5}
        removeClippedSubviews={true}
        renderItem={({ item }) => (
          <OrderCard
            orderId={item.id}
            itemsCount={item.items}
            timeRemaining={item.timeRemaining}
            earnings={item.earnings}
            status={item.status}
            onPress={() => {
              if (item.status === 'picking') {
                navigation.navigate('PickingScreen', { orderId: item.id });
              } else if (item.status === 'cold_bag_verification') {
                navigation.navigate('PackingScreen', { orderId: item.id });
              } else {
                navigation.navigate('OrderDetails', { orderId: item.id });
              }
            }}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No orders found</Text>
          </View>
        }
      />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.lg, paddingBottom: spacing.md },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xxl, fontFamily: typography.fontFamily.bold },
  tabs: { flexDirection: 'row', paddingHorizontal: spacing.lg, marginBottom: spacing.md },
  tab: { flex: 1, paddingVertical: spacing.sm, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: colors.border },
  activeTab: { borderBottomColor: colors.primary },
  tabText: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold },
  activeTabText: { color: colors.primary },
  list: { padding: spacing.lg },
  emptyContainer: { alignItems: 'center', marginTop: 100 },
  emptyText: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular },
  offlineContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  offlineTitle: { color: colors.text.primary, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold, marginBottom: spacing.sm },
  offlineSubtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, textAlign: 'center', marginBottom: spacing.xl },
  dashboardBtn: { minWidth: 200 },
});
