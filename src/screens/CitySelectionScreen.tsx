import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/navigation';
import { useAuthStore } from '../store/authStore';
import { ButtonPrimary, Header, CityCard } from '../components';
import { colors, spacing, typography } from '../theme';
import citiesData from '../data/cities.json';

type CitySelectionNavProp = NativeStackNavigationProp<AuthStackParamList, 'CitySelection'>;

export const CitySelectionScreen = () => {
  const navigation = useNavigation<CitySelectionNavProp>();
  const { setRegistrationStep, setField } = useAuthStore();
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null);

  const handleContinue = () => {
    if (!selectedCityId) return;
    setField({ cityId: selectedCityId });
    setRegistrationStep(5);
    navigation.navigate('HubSelection');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Select City" showBack={true} />
      <KeyboardAwareScrollView 
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
      >
        <Text style={styles.subtitle}>Choose your primary working city</Text>
        
        <FlatList
          data={citiesData}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <CityCard
              name={item.name}
              state={item.state}
              status={item.status as any}
              selected={selectedCityId === item.id}
              onPress={() => {
                if (item.status === 'active') {
                  setSelectedCityId(item.id);
                }
              }}
            />
          )}
        />

        <View style={styles.footer}>
          <ButtonPrimary 
            title="Continue" 
            onPress={handleContinue}
            disabled={!selectedCityId}
          />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, padding: spacing.md },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, marginBottom: spacing.lg, paddingHorizontal: spacing.sm },
  list: { paddingBottom: 100 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: spacing.xl, backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.border },
});
