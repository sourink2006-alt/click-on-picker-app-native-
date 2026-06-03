import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/navigation';
import { ButtonPrimary, Header } from '../components';
import { colors, radius, spacing, typography } from '../theme';
import { Ionicons } from '@expo/vector-icons';

type SelfieInstructionsNavProp = NativeStackNavigationProp<AuthStackParamList, 'SelfieInstructions'>;

export const SelfieInstructionsScreen = () => {
  const navigation = useNavigation<SelfieInstructionsNavProp>();

  const handleContinue = () => {
    navigation.navigate('SelfieCamera');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Selfie Verification" showBack={true} />
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.title}>Take a Selfie</Text>
          <Text style={styles.subtitle}>We need to verify your identity with a clear photo of your face.</Text>
        </View>

        <View style={styles.instructionsContainer}>
          <View style={styles.instructionItem}>
            <View style={styles.iconContainer}>
              <Ionicons name="sunny-outline" size={24} color={colors.primary} />
            </View>
            <Text style={styles.instructionText}>Ensure good lighting</Text>
          </View>
          
          <View style={styles.instructionItem}>
            <View style={styles.iconContainer}>
              <Ionicons name="glasses-outline" size={24} color={colors.primary} />
            </View>
            <Text style={styles.instructionText}>Remove glasses or hats</Text>
          </View>
          
          <View style={styles.instructionItem}>
            <View style={styles.iconContainer}>
              <Ionicons name="scan-outline" size={24} color={colors.primary} />
            </View>
            <Text style={styles.instructionText}>Keep your face within the frame</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <ButtonPrimary 
            title="Open Camera" 
            onPress={handleContinue} 
            style={styles.button}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1, padding: spacing.xl },
  header: { marginBottom: spacing.xl, marginTop: spacing.md },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xxl, fontFamily: typography.fontFamily.bold, marginBottom: spacing.sm },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, lineHeight: typography.lineHeight.md },
  instructionsContainer: { backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.lg, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.xl },
  instructionItem: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  iconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(46, 235, 127, 0.1)', justifyContent: 'center', alignItems: 'center', marginRight: spacing.md },
  instructionText: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium, flex: 1 },
  footer: { flex: 1, justifyContent: 'flex-end', marginTop: spacing.xl },
  button: { width: '100%' },
});
