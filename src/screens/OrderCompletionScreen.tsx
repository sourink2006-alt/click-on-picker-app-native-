import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { MainStackParamList } from '../types/navigation';
import { useOrderStore } from '../store/orderStore';
import { useEarningsStore } from '../store/earningsStore';
import { ButtonPrimary, Header } from '../components';
import { colors, radius, spacing, typography } from '../theme';

type OrderCompletionRouteProp = RouteProp<MainStackParamList, 'OrderCompletionScreen'>;
type OrderCompletionNavProp = NativeStackNavigationProp<MainStackParamList, 'MainTabs'>;

export const OrderCompletionScreen = () => {
  const route = useRoute<OrderCompletionRouteProp>();
  const navigation = useNavigation<OrderCompletionNavProp>();
  const { orderId } = route.params;
  
  const orders = useOrderStore((state) => state.orders);
  const updateOrderStatus = useOrderStore((state) => state.updateOrderStatus);
  const { addEarnings, incrementCompletedOrders } = useEarningsStore();
  
  const order = orders.find((o) => o.id === orderId);

  const handleMarkReady = () => {
    // Idempotency guard: only mark complete and credit earnings once
    if (order && order.status !== 'completed') {
      updateOrderStatus(orderId, 'completed');
      addEarnings(order.earnings || 45, orderId);
      incrementCompletedOrders();
    }
    (navigation as any).navigate('MainTabs');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <Header title="Picking Completed" showBack={false} />
      
      <View style={styles.content}>
        <View style={styles.circle}>
          <Ionicons name="checkmark" size={40} color={colors.background} />
        </View>

        <Text style={styles.title}>PICKING COMPLETED</Text>

        <View style={styles.detailsCard}>
          <View style={styles.row}>
            <Text style={styles.label}>Orders</Text>
            <Text style={styles.value}>ORD-{orderId.slice(0, 4)}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Delivery Agent</Text>
            <Text style={styles.value}>Arun Mehta</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>items</Text>
            <Text style={styles.highlightValue}>{order?.products.length || 0} Picked</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Total Bags</Text>
            <Text style={styles.value}>2</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.footer}>
        <ButtonPrimary 
          title="MARK READY FOR DELIVERY" 
          onPress={handleMarkReady} 
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, alignItems: 'center', padding: spacing.xl, paddingTop: 40 },
  circle: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: spacing.lg },
  title: { color: colors.primary, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold, marginBottom: spacing.xxl, letterSpacing: 1 },
  detailsCard: { width: '100%', backgroundColor: colors.card, borderRadius: radius.card, padding: spacing.xl, borderWidth: 1, borderColor: colors.border },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.md },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.05)', width: '100%' },
  label: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium },
  value: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.bold },
  highlightValue: { color: colors.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.bold },
  footer: { padding: spacing.xl },
});
