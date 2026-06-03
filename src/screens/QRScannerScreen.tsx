import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { MainStackParamList } from '../types/navigation';
import { ButtonPrimary, Header } from '../components';
import { useOrderStore } from '../store/orderStore';
import { DEV_MODE } from '../config/env';
import { colors, radius, spacing, typography } from '../theme';

type QRScannerNavProp = NativeStackNavigationProp<MainStackParamList, 'MainTabs'>;

const SIMULATION_ORDERS = [
  { 
    id: 'ORD-7842', items: 3, location: 'Sector 4', 
    data: { 
      orderId: 'ORD-7842', 
      items: [
        { id: '101', name: 'Amul Taaza Toned Milk', quantity: 2, weight: '500 ml', aisle: 'A-12', shelf: 'S2', barcode: '8901030793509', isColdChain: true, imageUri: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/10a.jpg' },
        { id: '102', name: 'Britannia Good Day Cashew Cookies', quantity: 1, weight: '600 g', aisle: 'A-14', shelf: 'S1', barcode: '8901063012721', isColdChain: false, imageUri: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/105417a.jpg' },
        { id: '103', name: 'Maggi 2-Minute Instant Noodles', quantity: 4, weight: '70 g', aisle: 'C-03', shelf: 'S4', barcode: '8901058814224', isColdChain: false, imageUri: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/13368a.jpg' }
      ], 
      earnings: 45 
    } 
  },
  { 
    id: 'ORD-7843', items: 2, location: 'Koramangala 5th Block', 
    data: { 
      orderId: 'ORD-7843', 
      items: [
        { id: '201', name: 'Kwality Wall\'s Cornetto Double Chocolate', quantity: 2, weight: '105 ml', aisle: 'F-01', shelf: 'S1', barcode: '8901030747441', isColdChain: true, imageUri: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/388915a.jpg' },
        { id: '202', name: 'Amul Butter (Pasteurised)', quantity: 1, weight: '100 g', aisle: 'F-02', shelf: 'S2', barcode: '8901262010014', isColdChain: true, imageUri: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/16a.jpg' }
      ], 
      earnings: 30 
    } 
  },
  { 
    id: 'ORD-7844', items: 1, location: 'Indiranagar 12th Main', 
    data: { 
      orderId: 'ORD-7844', 
      items: [
        { id: '301', name: 'Aashirvaad Shudh Chakki Whole Wheat Atta', quantity: 1, weight: '5 kg', aisle: 'B-04', shelf: 'S3', barcode: '8901725132338', isColdChain: false, imageUri: 'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/app/images/products/sliding_image/11494a.jpg' }
      ], 
      earnings: 60 
    } 
  }
];

export const QRScannerScreen = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const navigation = useNavigation<QRScannerNavProp>();
  const isFocused = useIsFocused();
  const addOrder = useOrderStore((state) => state.addOrder);
  const orders = useOrderStore((state) => state.orders);

  useEffect(() => {
    // Force a dummy error in DEV_MODE to simulate Expo Go camera issues if needed, or simply handle generic errors.
    // In many Expo Go environments on Android, CameraView might fail silently or throw, we'll assume it fails after mount if we catch something or we can mock the error.
  }, []);

  if (!permission) return <View style={styles.safeArea} />;

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Header title="SCAN ORDER QR" showBack={true} />
        <View style={styles.permissionContainer}>
          <Ionicons name="camera-outline" size={64} color={colors.text.secondary} />
          <Text style={styles.permissionTitle}>Camera Access Required</Text>
          <Text style={styles.permissionSubtitle}>We need camera access to scan admin QR codes for assigning orders.</Text>
          <ButtonPrimary title="Grant Permission" onPress={requestPermission} style={{ width: '100%' }} />
        </View>
      </SafeAreaView>
    );
  }

  const handleSimulateScan = (payload: any) => {
    setScanned(true);
    const existing = orders.find(o => o.id === payload.orderId);
    if (existing && existing.status !== 'completed' && !DEV_MODE) {
      alert('This order has already been scanned.');
      setTimeout(() => setScanned(false), 2000);
      return;
    }

    const newOrder = {
      id: payload.orderId,
      status: 'assigned' as const,
      items: payload.items.length || 0,
      pickedItems: 0,
      totalItems: payload.items.length || 0,
      pickProgress: 0,
      timeRemaining: '30 mins',
      earnings: payload.earnings || 45,
      createdAt: new Date().toISOString(),
      products: payload.items.map((item: any, idx: number) => ({
        id: item.id || `prod-${idx}-${Math.random()}`,
        name: item.name || 'Unknown Item',
        quantity: item.quantity || 1,
        weight: item.weight || '1 unit',
        aisle: item.aisle || 'A1',
        shelf: item.shelf || 'S1',
        barcode: item.barcode || '',
        isColdChain: item.isColdChain || false,
        imageUri: item.imageUri || '',
        picked: false
      })) || [],
    };
    
    addOrder(newOrder);
    (navigation as any).replace('OrderDetails', { orderId: payload.orderId });
  };

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    try {
      const payload = JSON.parse(data);
      if (payload.orderId && payload.items) {
        handleSimulateScan(payload);
      } else {
        alert('Invalid Order QR. Missing orderId.');
        setTimeout(() => setScanned(false), 2000);
      }
    } catch (e) {
      alert('Invalid QR code format. Please scan an Admin QR.');
      setTimeout(() => setScanned(false), 2000);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="SCAN ORDER QR" showBack={true} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Scanner Area */}
        <View style={styles.scannerWrapper}>
          <View style={styles.scannerBox}>
            {isFocused && !cameraError ? (
              <CameraView
                style={StyleSheet.absoluteFillObject}
                facing="back"
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
                onMountError={() => setCameraError(true)}
              />
            ) : null}

            {/* Simulated Error Overlay */}
            {cameraError && (
              <View style={styles.errorOverlay}>
                <View style={styles.errorCircle}>
                  <Text style={styles.errorIcon}>!</Text>
                </View>
                <Text style={styles.errorText}>Failed to access camera:</Text>
                <Text style={styles.errorText}>Unknown error</Text>
              </View>
            )}

            {/* Corner Indicators */}
            <View style={styles.cornerTopLeft} />
            <View style={styles.cornerTopRight} />
            <View style={styles.cornerBottomLeft} />
            <View style={styles.cornerBottomRight} />
          </View>
          
          <Text style={styles.helperText}>
            Point the camera at the Order QR Code on the Admin Dashboard screen.
          </Text>
        </View>

        {/* Simulation Mode Section */}
        {DEV_MODE && (
          <View style={styles.simulationContainer}>
            <View style={styles.simHeader}>
              <Text style={styles.simTitle}>SIMULATION MODE</Text>
              <View style={styles.simDivider} />
            </View>
            <Text style={styles.simSubtitle}>Select an order to simulate a QR scan:</Text>
            
            <View style={styles.simGrid}>
              {SIMULATION_ORDERS.map((order) => (
                <TouchableOpacity 
                  key={order.id} 
                  style={styles.simCard}
                  onPress={() => handleSimulateScan(order.data)}
                >
                  <Text style={styles.simCardTitle}>{order.id}</Text>
                  <Text style={styles.simCardDesc}>{order.items} items • {order.location}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  scrollContent: { flexGrow: 1, padding: spacing.lg, paddingBottom: 100 },
  permissionContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  permissionTitle: { color: colors.text.primary, fontSize: typography.fontSize.xl, fontFamily: typography.fontFamily.bold, marginTop: spacing.lg, marginBottom: spacing.sm },
  permissionSubtitle: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, textAlign: 'center', marginBottom: spacing.xxl },
  
  scannerWrapper: { alignItems: 'center', marginVertical: spacing.xl },
  scannerBox: { width: 250, height: 250, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: radius.card, overflow: 'hidden', position: 'relative', justifyContent: 'center', alignItems: 'center' },
  errorOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.card, zIndex: 10 },
  errorCircle: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, borderColor: colors.status.error, justifyContent: 'center', alignItems: 'center', marginBottom: spacing.md },
  errorIcon: { color: colors.status.error, fontSize: 24, fontFamily: typography.fontFamily.bold },
  errorText: { color: colors.status.error, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.medium, textAlign: 'center' },
  
  cornerTopLeft: { position: 'absolute', top: 20, left: 20, width: 30, height: 30, borderColor: colors.card, borderTopWidth: 4, borderLeftWidth: 4, zIndex: 20 },
  cornerTopRight: { position: 'absolute', top: 20, right: 20, width: 30, height: 30, borderColor: colors.card, borderTopWidth: 4, borderRightWidth: 4, zIndex: 20 },
  cornerBottomLeft: { position: 'absolute', bottom: 20, left: 20, width: 30, height: 30, borderColor: colors.card, borderBottomWidth: 4, borderLeftWidth: 4, zIndex: 20 },
  cornerBottomRight: { position: 'absolute', bottom: 20, right: 20, width: 30, height: 30, borderColor: colors.card, borderBottomWidth: 4, borderRightWidth: 4, zIndex: 20 },
  
  helperText: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, textAlign: 'center', marginTop: spacing.xxl, paddingHorizontal: spacing.xl, lineHeight: 20 },
  
  simulationContainer: { marginTop: spacing.xxl, backgroundColor: colors.card, padding: spacing.lg, borderRadius: radius.card, borderWidth: 1, borderColor: colors.border },
  simHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  simTitle: { color: colors.primary, fontSize: 12, fontFamily: typography.fontFamily.bold, letterSpacing: 1, marginRight: spacing.md },
  simDivider: { flex: 1, height: 1, backgroundColor: colors.border },
  simSubtitle: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, marginBottom: spacing.lg },
  simGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, justifyContent: 'space-between' },
  simCard: { width: '48%', backgroundColor: colors.background, padding: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border },
  simCardTitle: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.bold, marginBottom: spacing.xs },
  simCardDesc: { color: colors.text.secondary, fontSize: typography.fontSize.xs, fontFamily: typography.fontFamily.regular, lineHeight: 18 },
});
