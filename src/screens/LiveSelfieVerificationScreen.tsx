import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from '../store/appStore';
import { useAuthStore } from '../store/authStore';
import { ButtonPrimary, Header } from '../components';
import { colors, radius, spacing, typography } from '../theme';

export const LiveSelfieVerificationScreen = () => {
  const navigation = useNavigation();
  const [permission, requestPermission] = useCameraPermissions();
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const { setOnline, setSelfieVerified } = useAppStore();
  const setSelfieVerificationPhotoUri = useAuthStore((state) => state.setSelfieVerificationPhotoUri);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Header title="Camera Permission" showBack={true} />
        <View style={styles.permissionContainer}>
          <Ionicons name="camera-outline" size={64} color={colors.text.secondary} />
          <Text style={styles.permissionTitle}>Camera Access Required</Text>
          <Text style={styles.permissionSubtitle}>We need camera access to perform live selfie verification. This is mandatory for going online.</Text>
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
        setCapturedImage(photo.uri);
      }
    } catch (e) {
      console.log('Capture error', e);
      alert('Failed to capture image. Please check camera permissions and try again.');
    }
  };

  const verifyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (verifyTimerRef.current) clearTimeout(verifyTimerRef.current);
    };
  }, []);

  const handleVerify = () => {
    setIsVerifying(true);
    // Simulate API verification wait
    verifyTimerRef.current = setTimeout(() => {
      if (capturedImage) {
        setSelfieVerificationPhotoUri(capturedImage);
      }
      setSelfieVerified(true);
      setOnline(true);
      navigation.goBack();
    }, 1500);
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Live Verification" showBack={true} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Face Verification</Text>
          <Text style={styles.subtitle}>Take a fresh selfie to verify your identity and go online.</Text>
        </View>

        <View style={styles.cameraWrapper}>
          {!capturedImage ? (
            <>
              <CameraView 
                ref={cameraRef}
                style={styles.camera} 
                facing="front"
              />
              <View style={styles.focusFrameOverlay} pointerEvents="none" />
            </>
          ) : (
            <Image source={{ uri: capturedImage }} style={styles.camera} />
          )}
        </View>

        <View style={styles.actions}>
          {!capturedImage ? (
            <TouchableOpacity style={styles.captureButton} onPress={handleCapture}>
              <View style={styles.captureInner} />
            </TouchableOpacity>
          ) : (
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.retakeButton} onPress={handleRetake} disabled={isVerifying}>
                <Text style={styles.retakeText}>Retake</Text>
              </TouchableOpacity>
              <ButtonPrimary 
                title={isVerifying ? "Verifying..." : "Confirm & Go Online"}
                onPress={handleVerify}
                disabled={isVerifying}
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
  content: { flex: 1, padding: spacing.xl, justifyContent: 'space-between' },
  header: { marginBottom: spacing.xl },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xxl, fontFamily: typography.fontFamily.bold, marginBottom: spacing.sm },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular },
  cameraWrapper: { flex: 1, borderRadius: 200, overflow: 'hidden', alignSelf: 'center', width: 300, height: 400, marginBottom: spacing.xl, borderWidth: 2, borderColor: colors.primary },
  camera: { width: '100%', height: '100%' },
  focusFrameOverlay: { ...StyleSheet.absoluteFillObject, borderWidth: 4, borderColor: colors.primary, borderRadius: 200, borderStyle: 'dashed', margin: 10 },
  actions: { alignItems: 'center', marginBottom: spacing.xl, minHeight: 80, justifyContent: 'center' },
  captureButton: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center' },
  captureInner: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#FFFFFF' },
  buttonRow: { flexDirection: 'row', alignItems: 'center', width: '100%', justifyContent: 'space-between' },
  retakeButton: { paddingVertical: spacing.md, paddingHorizontal: spacing.xl, borderRadius: radius.button, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  retakeText: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold },
  continueButton: { flex: 1, marginLeft: spacing.md },
  button: { width: '100%' },
});
