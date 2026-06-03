import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import Constants from 'expo-constants';
import { AuthStackParamList } from '../types/navigation';
import { useAuthStore } from '../store/authStore';
import { ButtonPrimary, Header } from '../components';
import { colors, radius, spacing, typography } from '../theme';

export const PermissionsScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const setRegistrationStep = useAuthStore((state) => state.setRegistrationStep);
  const [cameraPermission, requestCamera] = useCameraPermissions();
  const [loading, setLoading] = useState(false);

  const requestAllPermissions = async () => {
    setLoading(true);
    try {
      if (!cameraPermission?.granted) {
        await requestCamera();
      }
      await Location.requestForegroundPermissionsAsync();
      
      setRegistrationStep(3);
      navigation.navigate('PersonalDetails');
    } catch (e) {
      console.log('Permission error', e);
      setRegistrationStep(3);
      navigation.navigate('PersonalDetails');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Permissions" showBack={true} />
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Enable Permissions</Text>
          <Text style={styles.subtitle}>
            To give you the best experience and assign nearby orders, we need access to the following:
          </Text>

          <View style={styles.permissionItem}>
            <View style={styles.iconContainer}>
              <Ionicons name="location-outline" size={24} color={colors.primary} />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.permTitle}>Location</Text>
              <Text style={styles.permDesc}>To assign orders from nearby hubs and track delivery routes.</Text>
            </View>
          </View>

          <View style={styles.permissionItem}>
            <View style={styles.iconContainer}>
              <Ionicons name="camera-outline" size={24} color={colors.primary} />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.permTitle}>Camera</Text>
              <Text style={styles.permDesc}>To scan QR codes and capture selfie verifications.</Text>
            </View>
          </View>

          <View style={styles.permissionItem}>
            <View style={styles.iconContainer}>
              <Ionicons name="notifications-outline" size={24} color={colors.primary} />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.permTitle}>Notifications</Text>
              <Text style={styles.permDesc}>To notify you about new order assignments and updates.</Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <ButtonPrimary 
            title={loading ? "Requesting..." : "Allow All"} 
            onPress={requestAllPermissions} 
            disabled={loading}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: spacing.xl },
  content: { flex: 1, paddingTop: spacing.md },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xxl, fontFamily: typography.fontFamily.bold, marginBottom: spacing.sm },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, marginBottom: spacing.xxl, lineHeight: typography.lineHeight.md },
  permissionItem: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xl, backgroundColor: colors.card, padding: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border },
  iconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(46, 235, 127, 0.1)', justifyContent: 'center', alignItems: 'center', marginRight: spacing.md },
  textContainer: { flex: 1 },
  permTitle: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold, marginBottom: 4 },
  permDesc: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, lineHeight: 18 },
  footer: { marginTop: 'auto' }
});
