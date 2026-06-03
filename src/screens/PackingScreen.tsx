import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { MainStackParamList } from '../types/navigation';
import { useOrderStore } from '../store/orderStore';
import { Header, ButtonPrimary } from '../components';
import { colors, radius, spacing, typography } from '../theme';

type PackingRouteProp = RouteProp<MainStackParamList, 'PackingScreen'>;
type PackingNavProp = NativeStackNavigationProp<MainStackParamList, 'PackingScreen'>;

export const PackingScreen = () => {
  const route = useRoute<PackingRouteProp>();
  const navigation = useNavigation<PackingNavProp>();
  const { orderId } = route.params;
  
  const updateOrderStatus = useOrderStore((state) => state.updateOrderStatus);
  const [bagsScanned, setBagsScanned] = useState(0);

  const handleFinishPacking = () => {
    // Set ready_for_delivery here — OrderCompletionScreen is solely responsible for 'completed'
    updateOrderStatus(orderId, 'ready_for_delivery');
    navigation.replace('OrderCompletionScreen', { orderId });
  };

  return (
    <View style={styles.container}>
      <Header title="Packing" showBack={true} />
      
      <View style={styles.content}>
        <View style={styles.illustration}>
          <Ionicons name="bag-check-outline" size={100} color={colors.primary} />
        </View>

        <Text style={styles.title}>Scan Packing Bags</Text>
        <Text style={styles.subtitle}>Scan the barcode on the bags to link them with this order.</Text>

        <View style={styles.scanCounter}>
          <Text style={styles.counterText}>{bagsScanned} Bags Scanned</Text>
        </View>

        <TouchableOpacity 
          style={styles.scanButton}
          onPress={() => setBagsScanned(prev => prev + 1)}
        >
          <Ionicons name="barcode-outline" size={32} color={colors.background} />
          <Text style={styles.scanButtonText}>Tap to Scan</Text>
        </TouchableOpacity>

      </View>
      
      <View style={styles.footer}>
        <ButtonPrimary 
          title="Complete Order" 
          onPress={handleFinishPacking} 
          disabled={bagsScanned === 0}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, padding: spacing.xl, alignItems: 'center', justifyContent: 'center' },
  illustration: { width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(46, 235, 127, 0.1)', justifyContent: 'center', alignItems: 'center', marginBottom: spacing.xxl },
  title: { color: colors.text.primary, fontSize: typography.fontSize.xl, fontFamily: typography.fontFamily.bold, marginBottom: spacing.sm, textAlign: 'center' },
  subtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, textAlign: 'center', marginBottom: spacing.xl },
  scanCounter: { backgroundColor: colors.card, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.xl },
  counterText: { color: colors.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold },
  scanButton: { flexDirection: 'row', backgroundColor: colors.primary, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderRadius: radius.button, alignItems: 'center' },
  scanButtonText: { color: colors.background, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold, marginLeft: spacing.sm },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: spacing.xl, backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.border },
});
