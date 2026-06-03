import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Header, ButtonSecondary, ButtonPrimary } from '../components';
import { useAuthStore } from '../store/authStore';
import { useTranslation } from '../hooks/useTranslation';
import { colors, radius, spacing, typography } from '../theme';

export const SettingsScreen = () => {
  const logout = useAuthStore((state) => state.logout);
  const navigation = useNavigation<any>();
  const [showLogout, setShowLogout] = useState(false);
  const { t } = useTranslation();

  const handleLogout = () => {
    setShowLogout(false);
    logout();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <Header title="Settings" showBack={true} />
      
      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('appSettings')}</Text>
          <TouchableOpacity style={styles.item}>
            <Text style={styles.itemText}>{t('pushNotifications')}</Text>
            <Text style={styles.itemValue}>Enabled</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('LanguageSelection')}>
            <Text style={styles.itemText}>{t('language')}</Text>
            <View style={styles.row}>
              <Text style={styles.itemValue}>{useAuthStore.getState().language || 'English'}</Text>
              <Ionicons name="chevron-forward" size={20} color={colors.text.secondary} />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('legal')}</Text>
          <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Terms')}>
            <Text style={styles.itemText}>{t('termsOfService')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Privacy')}>
            <Text style={styles.itemText}>{t('privacyPolicy')}</Text>
          </TouchableOpacity>
        </View>

        <ButtonSecondary 
          title={t('logout')} 
          onPress={() => setShowLogout(true)}
          style={styles.logoutBtn}
          textStyle={styles.logoutText}
        />
      </View>

      <Modal visible={showLogout} transparent={true} animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{t('logout')}</Text>
            <Text style={styles.modalSubtitle}>Are you sure you want to log out?</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalCancel} onPress={() => setShowLogout(false)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <ButtonPrimary title={t('logout')} onPress={handleLogout} style={styles.modalConfirm} />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, padding: spacing.lg },
  section: { marginBottom: spacing.xxl },
  sectionTitle: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.semiBold, marginBottom: spacing.sm, textTransform: 'uppercase' },
  item: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  itemText: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium },
  itemValue: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  logoutBtn: { marginTop: 'auto', borderColor: colors.status.error },
  logoutText: { color: colors.status.error },
  modalContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  modalContent: { backgroundColor: colors.card, width: '100%', borderRadius: radius.card, padding: spacing.xl },
  modalTitle: { color: colors.text.primary, fontSize: typography.fontSize.xl, fontFamily: typography.fontFamily.bold, marginBottom: spacing.sm, textAlign: 'center' },
  modalSubtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, marginBottom: spacing.xl, textAlign: 'center' },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between' },
  modalCancel: { flex: 1, paddingVertical: spacing.md, alignItems: 'center', justifyContent: 'center' },
  modalCancelText: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium },
  modalConfirm: { flex: 1, backgroundColor: colors.status.error },
});
