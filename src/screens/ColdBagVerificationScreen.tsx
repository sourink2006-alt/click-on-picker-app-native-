import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { MainStackParamList } from '../types/navigation';
import { ButtonPrimary } from '../components';
import { colors, radius, spacing, typography } from '../theme';

type ColdBagRouteProp = RouteProp<MainStackParamList, 'ColdBagVerification'>;
type ColdBagNavProp = NativeStackNavigationProp<MainStackParamList, 'ColdBagVerification'>;

export const ColdBagVerificationScreen = () => {
  const route = useRoute<ColdBagRouteProp>();
  const navigation = useNavigation<ColdBagNavProp>();
  const { orderId } = route.params;
  const [isVerified, setIsVerified] = useState(false);
  const verifyTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (verifyTimerRef.current) clearTimeout(verifyTimerRef.current);
    };
  }, []);

  const handleVerify = () => {
    setIsVerified(true);
    verifyTimerRef.current = setTimeout(() => {
      navigation.replace('OrderCompletionScreen', { orderId });
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={[styles.iconContainer, isVerified && styles.iconContainerSuccess]}>
          <Ionicons name={isVerified ? "checkmark" : "snow"} size={64} color={isVerified ? colors.status.success : colors.primary} />
        </View>
        <Text style={styles.title}>{isVerified ? 'VERIFIED' : 'COLD BAG REQUIRED'}</Text>
        <Text style={styles.subtitle}>
          {isVerified 
            ? 'Cold chain integrity secured.' 
            : 'Please place all frozen and refrigerated items in the insulated cold bag before proceeding.'}
        </Text>
      </View>
      
      <View style={styles.footer}>
        <ButtonPrimary 
          title={isVerified ? "Confirmed" : "Confirm Cold Bag Used"} 
          onPress={handleVerify}
          disabled={isVerified}
          style={isVerified ? { backgroundColor: colors.status.success } : undefined}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xxl },
  iconContainer: { width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(46, 235, 127, 0.1)', justifyContent: 'center', alignItems: 'center', marginBottom: spacing.xl },
  iconContainerSuccess: { backgroundColor: 'rgba(52, 199, 89, 0.1)' },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xl, fontFamily: typography.fontFamily.bold, marginBottom: spacing.md, letterSpacing: 1 },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, textAlign: 'center', lineHeight: 24, paddingHorizontal: spacing.lg },
  footer: { padding: spacing.xl },
});
