import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { MainStackParamList } from '../types/navigation';
import { useOrderStore } from '../store/orderStore';
import { Header, ButtonPrimary, StatusBadge } from '../components';
import { colors, radius, spacing, typography } from '../theme';

type OrderDetailsRouteProp = RouteProp<MainStackParamList, 'OrderDetails'>;
type OrderDetailsNavProp = NativeStackNavigationProp<MainStackParamList, 'OrderDetails'>;

export const OrderDetailsScreen = () => {
  const route = useRoute<OrderDetailsRouteProp>();
  const navigation = useNavigation<OrderDetailsNavProp>();
  const { orderId } = route.params;
  
  const orders = useOrderStore((state) => state.orders);
  const updateOrderStatus = useOrderStore((state) => state.updateOrderStatus);
  const order = orders.find((o) => o.id === orderId);

  if (!order) return <View style={styles.container}><Text>Order not found</Text></View>;

  const handleStartPicking = () => {
    updateOrderStatus(orderId, 'picking' as any);
    navigation.replace('PickingScreen', { orderId });
  };

  return (
    <View style={styles.container}>
      <Header title="Order Details" showBack={true} />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.orderId}>{order.id}</Text>
            <StatusBadge status={order.status as any} />
          </View>
          <View style={styles.divider} />
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Items</Text>
              <Text style={styles.statValue}>{order.items}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Earnings</Text>
              <Text style={styles.statValue}>₹{order.earnings}</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Time Left</Text>
              <Text style={[styles.statValue, { color: colors.status.warning }]}>{order.timeRemaining}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Item List</Text>
        {order.products.map((item, index) => (
          <View key={index} style={styles.itemRow}>
            <View style={styles.itemQty}><Text style={styles.itemQtyText}>{item.quantity}x</Text></View>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
              <Text style={styles.itemWeight}>{item.weight}</Text>
            </View>
            <View style={styles.itemLocation}>
              <Text style={styles.locationText}>{item.aisle}-{item.shelf}</Text>
            </View>
          </View>
        ))}

      </ScrollView>
      
      {order.status === 'assigned' && (
        <View style={styles.footer}>
          <ButtonPrimary title="Start Picking" onPress={handleStartPicking} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { padding: spacing.lg, paddingBottom: 100 },
  card: { backgroundColor: colors.card, padding: spacing.lg, borderRadius: radius.card, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.xl },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderId: { color: colors.text.primary, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { alignItems: 'center' },
  statLabel: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, marginBottom: 4 },
  statValue: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.bold },
  sectionTitle: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold, marginBottom: spacing.md },
  itemRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, padding: spacing.md, borderRadius: radius.md, marginBottom: spacing.sm, borderWidth: 1, borderColor: colors.border },
  itemQty: { width: 36, height: 36, borderRadius: radius.sm, backgroundColor: 'rgba(46, 235, 127, 0.1)', justifyContent: 'center', alignItems: 'center', marginRight: spacing.md },
  itemQtyText: { color: colors.primary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.bold },
  itemInfo: { flex: 1 },
  itemName: { color: colors.text.primary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.medium, marginBottom: 2 },
  itemWeight: { color: colors.text.secondary, fontSize: typography.fontSize.xs, fontFamily: typography.fontFamily.regular },
  itemLocation: { backgroundColor: colors.background, paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.border },
  locationText: { color: colors.text.secondary, fontSize: typography.fontSize.xs, fontFamily: typography.fontFamily.bold },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: spacing.xl, backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.border },
});
