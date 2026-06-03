import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import alertsData from '../data/alerts.json';
import { useAlertsStore } from '../store/alertsStore';
import { colors, radius, spacing, typography } from '../theme';

export const AlertsScreen = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const readAlertIds = useAlertsStore((state) => state.readAlertIds);
  const markAsRead = useAlertsStore((state) => state.markAsRead);

  // Map the static alerts to include the read status from the store
  const alerts = alertsData.map(alert => ({
    ...alert,
    read: readAlertIds.includes(alert.id)
  }));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Alerts</Text>
      </View>
      
      <FlatList
        data={alerts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: Math.max(insets.bottom + 90, 110) }]}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.alertCard, !item.read && styles.unreadCard]}
            onPress={() => {
              markAsRead(item.id);
              navigation.navigate('AlertDetails', { id: item.id });
            }}
          >
            <View style={styles.iconContainer}>
              <Ionicons 
                name={item.type === 'surge' ? 'trending-up' : item.type === 'success' ? 'checkmark-circle' : 'information-circle'} 
                size={24} 
                color={item.type === 'surge' ? colors.primary : item.type === 'success' ? colors.status.success : colors.status.info} 
              />
            </View>
            <View style={styles.content}>
              <View style={styles.titleRow}>
                <Text style={styles.alertTitle}>{item.title}</Text>
                {!item.read && <View style={styles.unreadDot} />}
              </View>
              <Text style={styles.message} numberOfLines={2}>{item.message}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.lg, paddingBottom: spacing.md },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xxl, fontFamily: typography.fontFamily.bold },
  list: { padding: spacing.lg, paddingBottom: 100 },
  alertCard: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  unreadCard: { borderColor: colors.primary, backgroundColor: 'rgba(46, 235, 127, 0.05)' },
  iconContainer: { marginRight: spacing.md, marginTop: 2 },
  content: { flex: 1 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  alertTitle: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold, flex: 1 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary },
  message: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, lineHeight: typography.lineHeight.sm },
});
