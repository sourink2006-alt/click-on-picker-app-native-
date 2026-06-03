import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { AuthStackParamList } from '../types/navigation';
import { ButtonPrimary, Header } from '../components';
import { colors, radius, spacing, typography } from '../theme';

export const PANCaptureScreen = () => {
  React.useEffect(() => {
    console.log('--- PANCaptureScreen MOUNTED ---');
  }, []);

  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const [permission, requestPermission] = useCameraPermissions();
  const [imageUri, setImageUri] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);

  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Header title="Camera Permission" showBack={true} />
        <View style={styles.permissionContainer}>
          <Ionicons name="camera-outline" size={64} color={colors.text.secondary} />
          <Text style={styles.permissionTitle}>Camera Access Required</Text>
          <Text style={styles.permissionSubtitle}>We need camera access to capture your PAN card photo.</Text>
          <ButtonPrimary title="Grant Permission" onPress={requestPermission} style={styles.button} />
        </View>
      </SafeAreaView>
    );
  }

  const handleCapture = async () => {
    console.log('--- CAPTURE BUTTON PRESSED ---');
    if (!cameraRef.current) {
      console.log('ERROR: cameraRef.current is null');
      return;
    }
    try {
      console.log('--- BEFORE takePictureAsync ---');
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.5, base64: false });
      console.log('--- AFTER takePictureAsync ---');
      if (photo) {
        console.log('--- URI RECEIVED ---', photo.uri);
        setImageUri(photo.uri);
      } else {
        console.log('ERROR: photo object is undefined');
      }
    } catch (e) {
      console.log('--- CAPTURE ERROR CAUGHT ---', e);
      alert('Failed to capture image. Please try again.');
    }
  };

  const handleRetake = () => {
    console.log('--- RETAKE PRESSED ---');
    setImageUri(null);
  };

  const handleUsePhoto = () => {
    console.log('--- USE PHOTO PRESSED ---');
    if (!imageUri) {
      console.log('ERROR: No imageUri');
      return;
    }
    console.log('--- BEFORE NAVIGATION ---', imageUri);
    navigation.navigate({ name: 'PANUpload', params: { uri: imageUri }, merge: true });
    console.log('--- AFTER NAVIGATION ---');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Capture PAN Card" showBack={true} />
      <View style={styles.content}>
        <View style={styles.instructionContainer}>
          <Text style={styles.instructionText}>Position your PAN card within the frame</Text>
        </View>
        
        <View style={styles.cameraWrapper}>
          {!imageUri ? (
            <>
              <CameraView ref={cameraRef} style={styles.camera} facing="back" onCameraReady={() => console.log('--- CAMERA READY ---')} />
              <View style={styles.focusFrameOverlay} pointerEvents="none" />
            </>
          ) : (
            <Image source={{ uri: imageUri }} style={styles.camera} onLoad={() => console.log('--- PREVIEW RENDERED ---')} />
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
              <ButtonPrimary title="Use Photo" onPress={handleUsePhoto} style={styles.continueButton} />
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
  instructionContainer: { alignItems: 'center', marginBottom: spacing.xl },
  instructionText: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold },
  cameraWrapper: { alignSelf: 'center', width: '100%', aspectRatio: 1.6, borderRadius: radius.md, overflow: 'hidden', marginBottom: spacing.xxl, borderWidth: 2, borderColor: colors.primary },
  camera: { width: '100%', height: '100%' },
  focusFrameOverlay: { ...StyleSheet.absoluteFillObject, borderWidth: 2, borderColor: colors.primary, borderRadius: radius.md, borderStyle: 'dashed', margin: 10 },
  actions: { alignItems: 'center', minHeight: 80, justifyContent: 'center' },
  captureButton: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center' },
  captureInner: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#FFFFFF' },
  buttonRow: { flexDirection: 'row', alignItems: 'center', width: '100%', justifyContent: 'space-between' },
  retakeButton: { paddingVertical: spacing.md, paddingHorizontal: spacing.xl, borderRadius: radius.button, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  retakeText: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold },
  continueButton: { flex: 1, marginLeft: spacing.md },
});
