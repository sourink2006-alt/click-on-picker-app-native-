import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../types/navigation';
import { useAuthStore } from '../store/authStore';
import { useEarningsStore } from '../store/earningsStore';
import { useTranslation } from '../hooks/useTranslation';
import profileData from '../data/profile.json';
import hubsData from '../data/hubs.json';
import { colors, radius, shadows, spacing, typography } from '../theme';

type ProfileNavProp = NativeStackNavigationProp<MainStackParamList, 'MainTabs'>;

interface MenuItemProps {
  icon: any;
  title: string;
  value?: string;
  onPress?: () => void;
}

const MenuItem = React.memo(({ icon, title, value, onPress }: MenuItemProps) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress} disabled={!onPress}>
    <View style={styles.menuIconContainer}>
      <Ionicons name={icon} size={20} color={colors.text.secondary} />
    </View>
    <Text style={styles.menuTitle}>{title}</Text>
    {value ? (
      <Text style={styles.menuValue}>{value}</Text>
    ) : (
      <Ionicons name="chevron-forward" size={20} color={colors.text.secondary} />
    )}
  </TouchableOpacity>
));

export const ProfileScreen = () => {
  const navigation = useNavigation<ProfileNavProp>();
  const fullName = useAuthStore((state) => state.fullName);
  const phone = useAuthStore((state) => state.phone);
  const bankName = useAuthStore((state) => state.bankName);
  const accountNumber = useAuthStore((state) => state.accountNumber);
  const hubId = useAuthStore((state) => state.hubId);
  const dob = useAuthStore((state) => state.dob);
  const profilePhotoUri = useAuthStore((state) => state.profilePhotoUri);
  const today = useEarningsStore((state) => state.today);
  const weekly = useEarningsStore((state) => state.weekly);
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  
  const hubName = useMemo(() => 
    hubsData.find(h => h.id === hubId)?.name || 'Primary Hub',
  [hubId]);
  const displayAccount = accountNumber ? `...${accountNumber.slice(-4)}` : 'Not added';

  const formatDob = (isoString: string) => {
    if (!isoString) return 'Not added';
    try {
      const d = new Date(isoString);
      return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
    } catch {
      return isoString;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('profile')}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('EditProfile')}>
          <Text style={styles.editBtn}>{t('edit')}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={[styles.scrollContent, { paddingBottom: Math.max(insets.bottom + 90, 110) }]}>
        <View style={styles.profileCard}>
          {profilePhotoUri ? (
            <Image source={{ uri: profilePhotoUri as string }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, { backgroundColor: colors.border, justifyContent: 'center', alignItems: 'center' }]}>
              <Ionicons name="person" size={40} color={colors.text.secondary} />
            </View>
          )}
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{fullName || profileData.name}</Text>
            <Text style={styles.pickerId}>{profileData.pickerId}</Text>
            <View style={styles.badgeContainer}>
              <View style={styles.badge}>
                <Ionicons name="star" size={14} color={colors.status.warning} />
                <Text style={styles.badgeText}>{profileData.rating}</Text>
              </View>
              <View style={styles.badgeSuccess}>
                <Text style={styles.badgeSuccessText}>Verified</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statCardTitle}>ORDERS</Text>
            <Text style={styles.statCardValue}>{today.ordersCompleted}<Text style={styles.statCardSubValue}>/35</Text></Text>
          </View>
          <TouchableOpacity style={styles.statCard} onPress={() => (navigation as any).navigate('EarningsBreakdown')}>
            <Text style={styles.statCardTitle}>Today's Earnings</Text>
            <Text style={styles.statCardValue}>₹{today.totalEarnings}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.statCard} onPress={() => (navigation as any).navigate('EarningsBreakdown')}>
            <Text style={styles.statCardTitle}>Weekly Earnings</Text>
            <Text style={styles.statCardValue}>₹{weekly.totalEarnings}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>{t('personalDetails')}</Text>
        <View style={styles.menuGroup}>
          <MenuItem icon="call-outline" title="Phone Number" value={phone || profileData.phone} />
          <MenuItem icon="calendar-outline" title="Date of Birth" value={formatDob(dob)} />
          <MenuItem icon="storefront-outline" title="Primary Hub" value={hubName} />
        </View>

        <Text style={styles.sectionTitle}>{t('bankAndKyc')}</Text>
        <View style={styles.menuGroup}>
          <MenuItem icon="card-outline" title="Bank Details" value={`${bankName || 'Bank'} (${displayAccount})`} onPress={() => (navigation as any).navigate('EditBankDetails')} />
          <MenuItem icon="document-text-outline" title="PAN Card" value="Verified" />
          <MenuItem icon="finger-print-outline" title="Aadhaar" value="Verified" />
        </View>

        <Text style={styles.sectionTitle}>{t('supportAndSettings')}</Text>
        <View style={styles.menuGroup}>
          <MenuItem icon="help-circle-outline" title="Help & Support" onPress={() => (navigation as any).navigate('HelpSupport')} />
          <MenuItem icon="play-circle-outline" title="Tutorial Videos" onPress={() => (navigation as any).navigate('TutorialVideos')} />
          <MenuItem icon="settings-outline" title="Settings" onPress={() => navigation.navigate('Settings')} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.lg, paddingBottom: spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xxl, fontFamily: typography.fontFamily.bold },
  editBtn: { color: colors.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium },
  scrollContent: { padding: spacing.lg, paddingBottom: 100 },
  profileCard: { flexDirection: 'row', backgroundColor: colors.card, padding: spacing.lg, borderRadius: radius.card, marginBottom: spacing.xl, borderWidth: 1, borderColor: colors.border, ...shadows.sm },
  avatar: { width: 80, height: 80, borderRadius: 40, marginRight: spacing.lg },
  profileInfo: { flex: 1, justifyContent: 'center' },
  name: { color: colors.text.primary, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold, marginBottom: 2 },
  pickerId: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, marginBottom: spacing.xs },
  badgeContainer: { flexDirection: 'row', alignItems: 'center' },
  badge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.sm, marginRight: spacing.sm },
  badgeText: { color: colors.text.primary, fontSize: typography.fontSize.xs, fontFamily: typography.fontFamily.medium, marginLeft: 4 },
  badgeSuccess: { backgroundColor: 'rgba(46, 235, 127, 0.2)', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: radius.sm },
  badgeSuccessText: { color: colors.status.success, fontSize: typography.fontSize.xs, fontFamily: typography.fontFamily.medium },
  sectionTitle: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold, marginBottom: spacing.md, marginLeft: spacing.xs },
  menuGroup: { backgroundColor: colors.card, borderRadius: radius.md, marginBottom: spacing.xl, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  menuIconContainer: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.05)', justifyContent: 'center', alignItems: 'center', marginRight: spacing.md },
  menuTitle: { flex: 1, color: colors.text.primary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.medium },
  menuValue: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular },
  statsGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xl, gap: spacing.sm },
  statCard: { flex: 1, backgroundColor: colors.card, borderRadius: radius.card, padding: spacing.md, borderWidth: 1, borderColor: colors.border },
  statCardTitle: { color: colors.text.secondary, fontSize: 10, fontFamily: typography.fontFamily.semiBold, marginBottom: spacing.sm, letterSpacing: 1 },
  statCardValue: { color: colors.text.primary, fontSize: typography.fontSize.xl, fontFamily: typography.fontFamily.bold },
  statCardSubValue: { fontSize: typography.fontSize.sm, color: colors.text.secondary },
});
