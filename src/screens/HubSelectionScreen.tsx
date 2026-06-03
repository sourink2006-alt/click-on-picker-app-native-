import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../types/navigation';
import { useAuthStore } from '../store/authStore';
import { ButtonPrimary, Header, HubCard } from '../components';
import { colors, spacing, typography } from '../theme';
import hubsData from '../data/hubs.json';

type HubSelectionNavProp = NativeStackNavigationProp<AuthStackParamList, 'HubSelection'>;

export const HubSelectionScreen = () => {
  const navigation = useNavigation<HubSelectionNavProp>();
  const { setRegistrationStep, setField } = useAuthStore();
  const [selectedHubId, setSelectedHubId] = useState<string | null>(null);

  const handleContinue = () => {
    if (!selectedHubId) return;
    setField({ hubId: selectedHubId });
    setRegistrationStep(6);
    navigation.navigate('AadhaarVerification');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Select Hub" showBack={true} />
      <KeyboardAwareScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
      >
        <View style={styles.content}>
          <Text style={styles.subtitle}>Choose your primary operating hub</Text>
          
          <FlatList
            data={hubsData}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <HubCard
                name={item.name}
                address={item.address}
                distance={item.distance}
                selected={selectedHubId === item.id}
                onPress={() => setSelectedHubId(item.id)}
              />
            )}
          />

          <View style={styles.footer}>
            <ButtonPrimary 
              title="Continue" 
              onPress={handleContinue}
              disabled={!selectedHubId}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1 },
  content: { flex: 1, padding: spacing.xl },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, marginBottom: spacing.lg, paddingHorizontal: spacing.sm },
  list: { paddingBottom: 100 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: spacing.xl, backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.border },
});
