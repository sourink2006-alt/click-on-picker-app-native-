import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

interface StatusBadgeProps {
  status: 'assigned' | 'accepted' | 'picking' | 'cold_bag_verification' | 'ready_for_delivery' | 'completed' | 'active' | 'inactive';
}

const getStatusColor = (status: StatusBadgeProps['status']) => {
  switch (status) {
    case 'completed':
    case 'ready_for_delivery':
    case 'active':
      return { bg: 'rgba(46, 235, 127, 0.2)', text: colors.status.success };
    case 'assigned':
    case 'accepted':
      return { bg: 'rgba(245, 166, 35, 0.2)', text: colors.status.warning };
    case 'picking':
    case 'cold_bag_verification':
      return { bg: 'rgba(77, 166, 255, 0.2)', text: colors.status.info };
    case 'inactive':
      return { bg: 'rgba(255, 77, 77, 0.2)', text: colors.status.error };
    default:
      return { bg: colors.border, text: colors.text.secondary };
  }
};

const getStatusText = (status: StatusBadgeProps['status']) => {
  if (status === 'cold_bag_verification') return 'Cold Bag';
  if (status === 'ready_for_delivery') return 'Ready';
  return status.charAt(0).toUpperCase() + status.slice(1);
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const { bg, text } = getStatusColor(status);
  
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: text }]}>{getStatusText(status)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.sm,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: typography.fontSize.xs,
    fontFamily: typography.fontFamily.medium,
  },
});
