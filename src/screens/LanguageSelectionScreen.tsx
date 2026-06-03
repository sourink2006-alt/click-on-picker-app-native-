import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../store/authStore';
import { Header } from '../components';
import { colors, radius, spacing, typography } from '../theme';
import { useNavigation } from '@react-navigation/native';

const LANGUAGES = ['English', 'Hindi', 'Bengali', 'Kannada', 'Tamil', 'Telugu', 'Malayalam'];

export const LanguageSelectionScreen = () => {
  const navigation = useNavigation();
  const { language, setLanguage } = useAuthStore();

  const handleSelect = (lang: string) => {
    setLanguage(lang);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="App Language" showBack={true} />
      <View style={styles.container}>
        {LANGUAGES.map((lang) => (
          <TouchableOpacity 
            key={lang} 
            style={[styles.languageItem, language === lang && styles.languageItemSelected]}
            onPress={() => handleSelect(lang)}
          >
            <Text style={[styles.languageText, language === lang && styles.languageTextSelected]}>{lang}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: spacing.xl },
  languageItem: { padding: spacing.lg, borderRadius: radius.md, backgroundColor: colors.card, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  languageItemSelected: { borderColor: colors.primary, backgroundColor: 'rgba(52, 199, 89, 0.1)' },
  languageText: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium },
  languageTextSelected: { color: colors.primary, fontFamily: typography.fontFamily.bold },
});
