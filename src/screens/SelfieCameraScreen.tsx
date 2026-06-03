import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { AuthStackParamList } from '../types/navigation';
import { useAuthStore } from '../store/authStore';
import { ButtonPrimary, Header } from '../components';
import { colors, radius, spacing, typography } from '../theme';

type SelfieCameraNavProp = NativeStackNavigationProp<AuthStackParamList, 'SelfieCamera'>;

export const SelfieCameraScreen = () => {
  const navigation = useNavigation<SelfieCameraNavProp>();
  const setRegistrationStep = useAuthStore((state) => state.setRegistrationStep);
  const setProfilePhotoUri = useAuthStore((state) => state.setProfilePhotoUri);
  const [permission, requestPermission] = useCameraPermissions();
  const [imageUri, setImageUri] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);

  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Header title="Selfie Verification" showBack={true} />
        <View style={styles.permissionContainer}>
          <Ionicons name="camera-outline" size={64} color={colors.text.secondary} />
          <Text style={styles.permissionTitle}>Camera Access Required</Text>
          <Text style={styles.permissionSubtitle}>We need camera access to capture your selfie for KYC verification.</Text>
          <ButtonPrimary title="Grant Permission" onPress={requestPermission} style={styles.button} />
        </View>
      </SafeAreaView>
    );
  }

  const handleCapture = async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.7, base64: false });
      if (photo) {
        setImageUri(photo.uri);
      }
    } catch (e) {
      console.log('Capture error', e);
      alert('Failed to capture selfie. Please try again.');
    }
  };

  const handleRetake = () => {
    setImageUri(null);
  };

  const handleContinue = () => {
    if (!imageUri) return;
    setProfilePhotoUri(imageUri);
    setRegistrationStep(10);
    navigation.navigate('BankDetails');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Selfie Verification" showBack={true} />
      <View style={styles.content}>
        <View style={styles.cameraWrapper}>
          {!imageUri ? (
            <>
              <CameraView 
                ref={cameraRef}
                style={styles.camera} 
                facing="front"
              />
              <View style={styles.focusFrameOverlay} pointerEvents="none" />
            </>
          ) : (
            <Image source={{ uri: imageUri }} style={styles.camera} />
          )}
        </View>

        <View style={styles.actions}>
          {!imageUri ? (
            <TouchableOpacity style={styles.captureButton} onPress={handleCapture}>
              <View style={styles.captureInner} />
            </TouchableOpacity>
          ) : (
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.retakeButton} onPress={handleRetake}>
                <Text style={styles.retakeText}>Retake</Text>
              </TouchableOpacity>
              <ButtonPrimary 
                title="Continue" 
                onPress={handleContinue} 
                style={styles.continueButton} 
              />
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  permissionContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  permissionTitle: { color: colors.text.primary, fontSize: typography.fontSize.xl, fontFamily: typography.fontFamily.bold, marginTop: spacing.lg, marginBottom: spacing.sm },
  permissionSubtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, textAlign: 'center', marginBottom: spacing.xxl },
  button: { width: '100%' },
  content: { flex: 1, padding: spacing.xl, justifyContent: 'center' },
  cameraWrapper: { alignSelf: 'center', width: 300, height: 400, borderRadius: 150, overflow: 'hidden', marginBottom: spacing.xxl, borderWidth: 2, borderColor: colors.primary },
  camera: { width: '100%', height: '100%' },
  focusFrameOverlay: { ...StyleSheet.absoluteFillObject, borderWidth: 3, borderColor: colors.primary, borderRadius: 150, borderStyle: 'dashed', margin: 5 },
  actions: { alignItems: 'center', minHeight: 80, justifyContent: 'center' },
  captureButton: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center' },
  captureInner: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#FFFFFF' },
  buttonRow: { flexDirection: 'row', alignItems: 'center', width: '100%', justifyContent: 'space-between' },
  retakeButton: { paddingVertical: spacing.md, paddingHorizontal: spacing.xl, borderRadius: radius.button, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  retakeText: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold },
  continueButton: { flex: 1, marginLeft: spacing.md },
});
