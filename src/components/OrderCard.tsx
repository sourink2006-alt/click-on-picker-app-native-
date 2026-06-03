import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { StatusBadge } from './StatusBadge';

interface OrderCardProps {
  orderId: string;
  itemsCount: number;
  timeRemaining: string;
  earnings: number;
  status: 'assigned' | 'accepted' | 'picking' | 'cold_bag_verification' | 'ready_for_delivery' | 'completed';
  onPress: () => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  orderId,
  itemsCount,
  timeRemaining,
  earnings,
  status,
  onPress,
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.header}>
        <Text style={styles.orderId}>{orderId}</Text>
        <StatusBadge status={status} />
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <Ionicons name="cube-outline" size={20} color={colors.text.secondary} />
          <Text style={styles.detailText}>{itemsCount} Items</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="time-outline" size={20} color={colors.text.secondary} />
          <Text style={styles.detailText}>{timeRemaining}</Text>
        </View>
        <View style={styles.detailItem}>
          <Ionicons name="cash-outline" size={20} color={colors.text.secondary} />
          <Text style={styles.detailText}>₹{earnings}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  orderId: {
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  detailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    marginLeft: spacing.xs,
  },
});
