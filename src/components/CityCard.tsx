import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadows, spacing, typography } from '../theme';

interface CityCardProps {
  name: string;
  state: string;
  status: 'active' | 'coming_soon';
  selected?: boolean;
  onPress: () => void;
}

export const CityCard: React.FC<CityCardProps> = ({ name, state, status, selected, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.card,
        selected && styles.cardSelected,
        status === 'coming_soon' && styles.cardDisabled,
      ]}
      onPress={onPress}
      disabled={status === 'coming_soon'}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.state}>{state}</Text>
      </View>
      <View style={styles.right}>
        {status === 'coming_soon' ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Soon</Text>
          </View>
        ) : (
          <Ionicons
            name={selected ? 'checkmark-circle' : 'chevron-forward'}
            size={24}
            color={selected ? colors.primary : colors.text.secondary}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  cardSelected: {
    borderColor: colors.primary,
    backgroundColor: 'rgba(46, 235, 127, 0.05)',
  },
  cardDisabled: {
    opacity: 0.6,
  },
  content: {
    flex: 1,
  },
  name: {
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    fontFamily: typography.fontFamily.semiBold,
    marginBottom: 2,
  },
  state: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
  },
  right: {
    marginLeft: spacing.md,
  },
  badge: {
    backgroundColor: colors.border,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  badgeText: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.xs,
    fontFamily: typography.fontFamily.medium,
  },
});
