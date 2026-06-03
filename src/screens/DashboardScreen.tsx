import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../types/navigation';
import { useAppStore } from '../store/appStore';
import { useAuthStore } from '../store/authStore';
import { useEarningsStore } from '../store/earningsStore';
import { useTranslation } from '../hooks/useTranslation';
import { ButtonPrimary } from '../components';
import profileData from '../data/profile.json';
import { colors, radius, shadows, spacing, typography } from '../theme';

type DashboardNavProp = NativeStackNavigationProp<MainStackParamList, 'MainTabs'>;

export const DashboardScreen = () => {
  const navigation = useNavigation<DashboardNavProp>();
  const isOnline = useAppStore((state) => state.isOnline);
  const isSelfieVerified = useAppStore((state) => state.isSelfieVerified);
  const toggleOnlineStatus = useAppStore((state) => state.toggleOnlineStatus);
  const today = useEarningsStore((state) => state.today);
  const fullName = useAuthStore((state) => state.fullName);
  const profilePhotoUri = useAuthStore((state) => state.profilePhotoUri);
  const firstName = fullName ? fullName.split(' ')[0] : 'Partner';
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  const handleToggle = () => {
    if (!isOnline) {
      navigation.navigate('LiveSelfieVerification');
    } else {
      toggleOnlineStatus();
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.scrollContent, { paddingBottom: Math.max(insets.bottom + 90, 110) }]}>
        
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.profileInfo}>
            {profilePhotoUri ? (
              <Image source={{ uri: profilePhotoUri as string }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, { backgroundColor: colors.border, justifyContent: 'center', alignItems: 'center' }]}>
                <Ionicons name="person" size={24} color={colors.text.secondary} />
              </View>
            )}
            <View>
              <Text style={styles.name}>{t('hi')} {firstName}</Text>
              <Text style={styles.pickerId}>{profileData.pickerId} • {profileData.hub.name}</Text>
            </View>
          </View>
          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={16} color={colors.status.warning} />
            <Text style={styles.ratingText}>{profileData.rating}</Text>
          </View>
        </View>

        {/* Online Status Toggle */}
        <View style={styles.statusCard}>
          <View style={{ flex: 1, paddingRight: spacing.sm }}>
            <Text style={styles.statusTitle}>
              {isOnline ? t('youAreOnline') : t('youAreOffline')}
            </Text>
            <Text style={styles.statusSubtitle}>
              {isOnline ? t('waitingForOrders') : t('goOnlineToReceive')}
            </Text>
          </View>
          <Switch
            value={isOnline && isSelfieVerified}
            onValueChange={handleToggle}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.text.primary}
            ios_backgroundColor={colors.border}
          />
        </View>

        {/* Empty State / Dashboard Content */}
        {!isOnline ? (
          <View style={styles.emptyState}>
            <Ionicons name="moon-outline" size={64} color={colors.text.secondary} />
            <Text style={styles.emptyTitle}>{t('youAreOffline')}</Text>
            <Text style={styles.emptySubtitle}>{t('youAreOfflineDesc')}</Text>
          </View>
        ) : (
          <View style={styles.dashboardContainer}>
            <TouchableOpacity 
              style={styles.scanActionContainer}
              activeOpacity={0.8}
              onPress={() => navigation.navigate('QRScanner')}
            >
              <Ionicons name="scan-outline" size={24} color={colors.text.primary} style={styles.scanIcon} />
              <Text style={styles.scanActionTitle}>SCAN ORDER QR</Text>
            </TouchableOpacity>

            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statCardTitle}>ORDERS</Text>
                <Text style={styles.statCardValue}>{today.ordersCompleted}<Text style={styles.statCardSubValue}>/35</Text></Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statCardTitle}>ACCURACY</Text>
                <Text style={[styles.statCardValue, {color: colors.primary}]}>98.2%</Text>
              </View>
              <TouchableOpacity style={styles.statCard} onPress={() => (navigation as any).navigate('EarningsBreakdown')}>
                <Text style={styles.statCardTitle}>EARNINGS</Text>
                <Text style={styles.statCardValue}>₹{today.totalEarnings}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.longCard}>
              <View style={styles.longCardHeader}>
                <Text style={styles.longCardTitle}>Shift Progress</Text>
                <Text style={styles.longCardHighlight}>66%</Text>
              </View>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: '66%' }]} />
              </View>
              <View style={styles.longCardFooter}>
                <Text style={styles.longCardSubtext}>Morning Shift</Text>
                <Text style={styles.longCardSubtext}>6:00 AM - 2:00 PM</Text>
              </View>
            </View>

            <View style={styles.longCard}>
              <View style={styles.longCardHeader}>
                <Text style={styles.longCardTitle}>Avg Pick Time</Text>
                <Text style={styles.longCardHighlight}>2m 14s</Text>
              </View>
              <Text style={styles.longCardSubtext}>per order</Text>
            </View>

            <View style={styles.longCard}>
              <View style={styles.longCardHeader}>
                <Text style={styles.longCardTitle}>Store Rank</Text>
                <Text style={styles.longCardHighlight}>#3</Text>
              </View>
              <Text style={styles.longCardSubtext}>18 pickers today</Text>
            </View>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    marginRight: spacing.md,
  },
  name: {
    color: colors.text.primary,
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semiBold,
  },
  pickerId: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  ratingText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.medium,
    marginLeft: 4,
  },
  statusCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
    marginBottom: spacing.xxl,
  },
  statusTitle: {
    color: colors.text.primary,
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.semiBold,
  },
  statusSubtitle: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.sm,
    fontFamily: typography.fontFamily.regular,
    marginTop: 4,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xxl,
  },
  activeState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xxl,
  },
  radarContainer: {
    width: 120,
    height: 120,
    borderRadius: radius.full,
    backgroundColor: 'rgba(46, 235, 127, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    color: colors.text.primary,
    fontSize: typography.fontSize.xl,
    fontFamily: typography.fontFamily.semiBold,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  emptySubtitle: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.md,
    fontFamily: typography.fontFamily.regular,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  dashboardContainer: {
    flex: 1,
  },
  scanActionContainer: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: radius.card,
    paddingVertical: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  scanIcon: {
    marginRight: spacing.sm,
  },
  scanActionTitle: {
    color: colors.text.primary,
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.bold,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statCardTitle: {
    color: colors.text.secondary,
    fontSize: 10,
    fontFamily: typography.fontFamily.semiBold,
    marginBottom: spacing.sm,
    letterSpacing: 1,
  },
  statCardValue: {
    color: colors.text.primary,
    fontSize: typography.fontSize.xl,
    fontFamily: typography.fontFamily.bold,
  },
  statCardSubValue: {
    fontSize: typography.fontSize.sm,
    color: colors.text.secondary,
  },
  longCard: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  longCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  longCardTitle: {
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    fontFamily: typography.fontFamily.semiBold,
  },
  longCardHighlight: {
    color: colors.primary,
    fontSize: typography.fontSize.md,
    fontFamily: typography.fontFamily.bold,
  },
  longCardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  longCardSubtext: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.xs,
    fontFamily: typography.fontFamily.regular,
    marginTop: 4,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    marginTop: spacing.md,
  },
  progressBarFill: {
    height: 6,
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
});
