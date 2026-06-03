import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { AuthStackParamList } from '../types/navigation';
import { useAuthStore } from '../store/authStore';
import { ButtonPrimary, Header, InputField } from '../components';
import { colors, radius, spacing, typography } from '../theme';

type PANUploadNavProp = NativeStackNavigationProp<AuthStackParamList, 'PANUpload'>;

export const PANUploadScreen = () => {
  const navigation = useNavigation<PANUploadNavProp>();
  const route = useRoute<RouteProp<AuthStackParamList, 'PANUpload'>>();
  const setRegistrationStep = useAuthStore((state) => state.setRegistrationStep);
  const [panNumber, setPanNumber] = useState('');
  const [panError, setPanError] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);

  React.useEffect(() => {
    if (__DEV__) console.log('PANUploadScreen mounted');
    if (route.params?.uri) {
      setImageUri(route.params.uri);
    }
  }, [route.params?.uri]);

  const validatePAN = (text: string) => {
    setPanNumber(text);
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (text.length > 0 && !panRegex.test(text)) {
      setPanError('Invalid PAN format (e.g. ABCDE1234F)');
    } else {
      setPanError('');
    }
  };

  const pickImageCamera = () => {
    navigation.navigate('PANCapture');
  };

  const pickImageGallery = async () => {
    if (__DEV__) console.log('--- PAN UPLOAD: Gallery Flow Started ---');
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        if (__DEV__) console.log('Permission denied by user.');
        return alert('Sorry, we need gallery permissions!');
      }

      const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.8 });
      
      if (!result.canceled && result.assets && result.assets.length > 0 && result.assets[0].uri) {
        setImageUri(result.assets[0].uri);
      } else {
        if (__DEV__) console.log('Gallery cancelled or no URI found in result.');
      }
    } catch (e) {
      if (__DEV__) console.log('Gallery error caught in try/catch block:', e);
      alert('Failed to open gallery. Please try again.');
    }
  };

  const handleContinue = () => {
    if (!imageUri || panNumber.length !== 10 || panError) return;
    setRegistrationStep(9);
    navigation.navigate('SelfieInstructions');
  };

  const isValid = imageUri && panNumber.length === 10 && !panError;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="KYC Verification" showBack={true} />
      <KeyboardAwareScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
      >
        <View style={styles.header}>
          <Text style={styles.title}>PAN Card Details</Text>
          <Text style={styles.subtitle}>Upload a clear photo of your PAN card</Text>
        </View>

        <View style={styles.uploadArea}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.previewImage} />
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="camera-outline" size={48} color={colors.text.secondary} />
              <Text style={styles.uploadSubtitle}>No image selected</Text>
            </View>
          )}
        </View>

        <View style={styles.imageActions}>
          <TouchableOpacity style={styles.actionButton} onPress={pickImageCamera}>
            <Ionicons name="camera" size={20} color={colors.text.primary} style={styles.actionIcon} />
            <Text style={styles.actionText}>Take Photo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={pickImageGallery}>
            <Ionicons name="images" size={20} color={colors.text.primary} style={styles.actionIcon} />
            <Text style={styles.actionText}>Choose From Gallery</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <InputField
            label="PAN Number"
            placeholder="ABCDE1234F"
            autoCapitalize="characters"
            maxLength={10}
            value={panNumber}
            onChangeText={(text) => validatePAN(text.toUpperCase())}
            error={panError}
          />
        </View>

        <ButtonPrimary 
          title="Continue" 
          onPress={handleContinue}
          disabled={!isValid}
          style={styles.button}
        />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1, padding: spacing.xl },
  header: { marginBottom: spacing.xl, marginTop: spacing.md },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xxl, fontFamily: typography.fontFamily.bold, marginBottom: spacing.sm },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular },
  uploadArea: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, height: 200, justifyContent: 'center', alignItems: 'center', marginBottom: spacing.md, overflow: 'hidden' },
  emptyState: { alignItems: 'center' },
  uploadSubtitle: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, marginTop: 4 },
  previewImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  imageActions: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.xl, gap: spacing.sm },
  actionButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.border, paddingVertical: spacing.md, paddingHorizontal: spacing.sm, borderRadius: radius.md },
  actionIcon: { marginRight: spacing.sm },
  actionText: { color: colors.text.primary, fontSize: typography.fontSize.xs, fontFamily: typography.fontFamily.semiBold, textAlign: 'center' },
  form: { marginBottom: spacing.xxl },
  button: { marginTop: 'auto' },
});
