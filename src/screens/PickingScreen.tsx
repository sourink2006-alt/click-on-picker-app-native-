import React, { useRef, useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions, Image, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { MainStackParamList } from '../types/navigation';
import { useOrderStore } from '../store/orderStore';
import { useEarningsStore } from '../store/earningsStore';
import { colors, radius, spacing, typography } from '../theme';

type PickingRouteProp = RouteProp<MainStackParamList, 'PickingScreen'>;
type PickingNavProp = NativeStackNavigationProp<MainStackParamList, 'PickingScreen'>;

const { width } = Dimensions.get('window');

const isProductColdChain = (item: any) => {
  if (item.isColdChain === true || item.storageType === 'cold' || item.storageType === 'frozen') return true;
  const nameStr = (item.name || '').toLowerCase();
  if (nameStr.includes('milk') || nameStr.includes('curd') || nameStr.includes('butter') || 
      nameStr.includes('cheese') || nameStr.includes('ice cream') || nameStr.includes('frozen')) {
    return true;
  }
  return false;
};

export const PickingScreen = () => {
  const route = useRoute<PickingRouteProp>();
  const navigation = useNavigation<PickingNavProp>();
  const { orderId } = route.params;
  
  const orders = useOrderStore((state) => state.orders);
  const toggleProductPicked = useOrderStore((state) => state.toggleProductPicked);
  const reportIssue = useOrderStore((state) => state.reportIssue);
  
  const order = orders.find((o) => o.id === orderId);
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timer, setTimer] = useState(0);
  
  const [issueModalVisible, setIssueModalVisible] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const ISSUE_OPTIONS = [
    'Product Not Found',
    'Wrong Product at Location',
    'Damaged Product',
    'Barcode Not Matching',
    'Quantity Mismatch',
    'Shelf Empty',
    'Other'
  ];

  useEffect(() => {
    setTimer(0);  // reset whenever orderId changes
    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [orderId]);  // dep on orderId — not empty array

  if (!order) return <View style={styles.container}><Text>Order not found</Text></View>;

  const totalItems = order.products.length;
  const pickedItems = order.products.filter(p => p.picked).length;
  const progress = totalItems === 0 ? 0 : pickedItems / totalItems;

  const routes = Array.from(new Set(order.products.map(p => p.aisle))).filter(Boolean);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleNext = () => {
    if (currentIndex < totalItems - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      flatListRef.current?.scrollToIndex({ index: currentIndex - 1, animated: true });
    }
  };

  const onScroll = (event: any) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = Math.round(event.nativeEvent.contentOffset.x / slideSize);
    setCurrentIndex(index);
  };

  const handleItemCompletion = (productId: string) => {
    const newPickedCount = order.products.filter(p => p.id === productId ? true : p.picked).length; // True because we are picking or skipping it now
    if (newPickedCount === totalItems) {
      const hasColdChain = order.products.some(isProductColdChain);
      if (hasColdChain) {
        navigation.replace('ColdBagVerification', { orderId });
      } else {
        navigation.replace('OrderCompletionScreen', { orderId });
      }
    } else {
      if (currentIndex < totalItems - 1) {
        setTimeout(() => {
          handleNext();
        }, 300);
      }
    }
  };

  const handlePickProduct = (productId: string) => {
    toggleProductPicked(orderId, productId);
    handleItemCompletion(productId);
  };

  const handleReportIssue = (issueText: string) => {
    if (selectedProductId) {
      reportIssue(orderId, selectedProductId, issueText);
      setIssueModalVisible(false);
      setSelectedProductId(null);
      handleItemCompletion(selectedProductId);
    }
  };

  const openIssueModal = useCallback((productId: string) => {
    setSelectedProductId(productId);
    setIssueModalVisible(true);
  }, []);

  const renderItem = useCallback(({ item, index }: { item: any; index: number }) => {
    const isCold = isProductColdChain(item);

    return (
      <View style={styles.carouselItem}>
        <View style={styles.card}>
          <View style={styles.cardContent}>
            <View style={styles.cardTop}>
              <View style={styles.locationTag}>
                <Text style={styles.locationText}>{item.aisle}-{item.shelf}</Text>
              </View>
              {isCold && (
                <View style={styles.coldChainBadge}>
                  <Text style={styles.coldChainText}>COLD-CHAIN</Text>
                </View>
              )}
            </View>

            <View style={styles.imageSection}>
              <View style={styles.imagePlaceholder}>
                <Ionicons name="image-outline" size={48} color={colors.text.secondary} />
                {isCold && (
                  <View style={styles.snowflakeBadge}>
                    <Ionicons name="snow" size={12} color="#fff" />
                  </View>
                )}
              </View>
              <View style={styles.qtyBadge}>
                <Text style={styles.qtyText}>QTY: {item.quantity}</Text>
              </View>
            </View>

            <View style={styles.infoSection}>
              <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
              <Text style={styles.productWeight}>{item.weight}</Text>

              <View style={styles.barcodeBox}>
                <Text style={styles.barcodeText}>{item.barcode || '8901030793509'}</Text>
              </View>
              
              {item.skipped && (
                <View style={styles.issueReportedBadge}>
                  <Ionicons name="alert-circle" size={12} color={colors.status.error} style={{marginRight: 4}} />
                  <Text style={styles.issueReportedText}>ISSUE REPORTED</Text>
                </View>
              )}
            </View>
          </View>

          <View style={styles.issueRow}>
            {!item.skipped && (
              <TouchableOpacity style={styles.issueButton} onPress={() => openIssueModal(item.id)}>
                <Text style={styles.issueButtonText}>ISSUE?</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  }, [openIssueModal]);

  const currentItem = order.products[currentIndex];
  const isCurrentPicked = currentItem?.picked;
  const isCurrentSkipped = currentItem?.skipped;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Custom Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.headerTitleRow}>
            <Text style={styles.headerTitle}>{orderId}</Text>
            <Ionicons name="home-outline" size={16} color={colors.text.secondary} style={{marginLeft: 8}} />
          </View>
          <Text style={styles.headerLocation}>Sector 4, HSR Layout</Text>
        </View>
        <View style={styles.headerRight}>
          <Text style={styles.timerText}>{formatTime(timer)}</Text>
          <Text style={styles.limitText}>LIMIT 01:40</Text>
        </View>
      </View>
      
      {/* Progress Bar */}
      <View style={styles.progressSection}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
        <Text style={styles.progressCountText}>{pickedItems}/{totalItems}</Text>
      </View>

      {/* Routes */}
      <View style={styles.routesContainer}>
        <Text style={styles.routeLabel}>ROUTE</Text>
        {routes.map((rt, i) => (
          <React.Fragment key={i}>
            <View style={[styles.routeChip, order.products[currentIndex]?.aisle === rt && styles.routeChipActive]}>
              <Text style={[styles.routeText, order.products[currentIndex]?.aisle === rt && styles.routeTextActive]}>{rt}</Text>
            </View>
            {i < routes.length - 1 && <Text style={styles.routeDots}>···</Text>}
          </React.Fragment>
        ))}
      </View>

      {/* Numbered Indicators */}
      <View style={styles.dotIndicatorRow}>
        {order.products.map((_, i) => (
          <View key={i} style={[styles.numberDot, i === currentIndex && styles.numberDotActive]}>
            <Text style={[styles.numberText, i === currentIndex && styles.numberTextActive]}>{i + 1}</Text>
          </View>
        ))}
      </View>

      <View style={styles.listContainer}>
        <FlatList
          ref={flatListRef}
          data={order.products}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          onMomentumScrollEnd={onScroll}
          contentContainerStyle={{ alignItems: 'stretch' }}
          initialNumToRender={1}
          windowSize={3}
          maxToRenderPerBatch={2}
          removeClippedSubviews={true}
        />
      </View>

      <View style={styles.controlsWrapper}>
        <View style={styles.controlsRow}>
          <TouchableOpacity style={styles.iconBtn} onPress={handlePrev} disabled={currentIndex === 0}>
            <Ionicons name="chevron-back" size={24} color={currentIndex === 0 ? colors.text.secondary : colors.text.primary} />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.pickBtn, isCurrentPicked && styles.pickBtnActive]} 
            onPress={() => handlePickProduct(currentItem.id)}
            activeOpacity={0.8}
          >
            <Ionicons name="checkmark" size={20} color={isCurrentPicked ? colors.background : colors.text.primary} style={{marginRight: 8}} />
            <Text style={[styles.pickBtnText, isCurrentPicked && {color: colors.background}]}>
              PRODUCT PICKED
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconBtn} onPress={handleNext} disabled={currentIndex === totalItems - 1}>
            <Ionicons name="chevron-forward" size={24} color={currentIndex === totalItems - 1 ? colors.text.secondary : colors.text.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Issue Modal */}
      <Modal visible={issueModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Report Issue</Text>
            <Text style={styles.modalSubtitle}>What is wrong with this product?</Text>
            
            {ISSUE_OPTIONS.map((opt, i) => (
              <TouchableOpacity key={i} style={styles.modalOption} onPress={() => handleReportIssue(opt)}>
                <Text style={styles.modalOptionText}>{opt}</Text>
              </TouchableOpacity>
            ))}
            
            <TouchableOpacity style={styles.modalCancel} onPress={() => setIssueModalVisible(false)}>
              <Text style={styles.modalCancelText}>CANCEL</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.lg },
  headerLeft: { justifyContent: 'center' },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { color: colors.text.primary, fontSize: typography.fontSize.xl, fontFamily: typography.fontFamily.bold },
  headerLocation: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, marginTop: 2 },
  headerRight: { alignItems: 'flex-end', justifyContent: 'center' },
  timerText: { color: colors.text.primary, fontSize: typography.fontSize.xxl, fontFamily: typography.fontFamily.bold, letterSpacing: 1 },
  limitText: { color: colors.text.secondary, fontSize: 10, fontFamily: typography.fontFamily.semiBold, letterSpacing: 1, marginTop: 2 },
  
  progressSection: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.xl, marginBottom: spacing.md },
  progressTrack: { flex: 1, height: 4, backgroundColor: colors.card, borderRadius: 2, marginRight: spacing.md, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 2 },
  progressCountText: { color: colors.text.primary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.bold },
  
  routesContainer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.xl, marginBottom: spacing.xl },
  routeLabel: { color: colors.text.secondary, fontSize: 10, fontFamily: typography.fontFamily.bold, letterSpacing: 1, marginRight: spacing.md },
  routeChip: { backgroundColor: colors.card, paddingHorizontal: spacing.md, paddingVertical: 4, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.border },
  routeChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  routeText: { color: colors.text.secondary, fontSize: typography.fontSize.xs, fontFamily: typography.fontFamily.bold },
  routeTextActive: { color: colors.background },
  routeDots: { color: colors.text.secondary, marginHorizontal: spacing.sm, fontSize: 10 },
  
  dotIndicatorRow: { flexDirection: 'row', justifyContent: 'center', marginBottom: spacing.xxl, gap: spacing.md },
  numberDot: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.card, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  numberDotActive: { borderColor: colors.primary, backgroundColor: 'transparent' },
  numberText: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.semiBold },
  numberTextActive: { color: colors.primary, fontFamily: typography.fontFamily.bold },
  
  listContainer: { flex: 1, justifyContent: 'center' },
  carouselItem: { width, alignItems: 'center', paddingHorizontal: spacing.xl, paddingBottom: spacing.md, justifyContent: 'center' },
  card: { width: '100%', height: 440, backgroundColor: colors.card, borderRadius: radius.card, padding: spacing.xl, borderWidth: 1, borderColor: colors.border, justifyContent: 'space-between' },
  cardContent: { alignItems: 'center' },
  
  cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: spacing.sm },
  locationTag: { backgroundColor: 'transparent', paddingHorizontal: spacing.lg, paddingVertical: 6, borderRadius: radius.full, borderWidth: 1, borderColor: colors.primary },
  locationText: { color: colors.primary, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold, letterSpacing: 1 },
  coldChainBadge: { backgroundColor: 'rgba(56, 189, 248, 0.1)', paddingHorizontal: spacing.sm, paddingVertical: 6, borderRadius: radius.sm, borderWidth: 1, borderColor: '#38BDF8', justifyContent: 'center' },
  coldChainText: { color: '#38BDF8', fontSize: 10, fontFamily: typography.fontFamily.bold, letterSpacing: 1 },
  
  imageSection: { alignItems: 'center', marginBottom: spacing.md, width: '100%' },
  imagePlaceholder: { width: 110, height: 110, backgroundColor: colors.background, borderRadius: radius.md, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.border, position: 'relative' },
  snowflakeBadge: { position: 'absolute', top: -10, right: -10, width: 24, height: 24, borderRadius: 12, backgroundColor: '#38BDF8', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: colors.card, zIndex: 5 },
  qtyBadge: { backgroundColor: 'rgba(46, 235, 127, 0.1)', paddingHorizontal: spacing.lg, paddingVertical: 6, borderRadius: radius.full, marginTop: spacing.xs, borderWidth: 1, borderColor: colors.primary },
  qtyText: { color: colors.primary, fontSize: typography.fontSize.xs, fontFamily: typography.fontFamily.bold, letterSpacing: 1 },
  
  infoSection: { alignItems: 'center', width: '100%', paddingHorizontal: spacing.md },
  productName: { color: colors.text.primary, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold, textAlign: 'center', marginBottom: 2 },
  productWeight: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.regular, marginBottom: spacing.sm },
  
  barcodeBox: { backgroundColor: colors.background, paddingHorizontal: spacing.xl, paddingVertical: spacing.sm, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.xs },
  barcodeText: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, letterSpacing: 2 },
  
  issueReportedBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(239, 68, 68, 0.1)', paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.status.error, marginTop: spacing.sm },
  issueReportedText: { color: colors.status.error, fontSize: 10, fontFamily: typography.fontFamily.bold, letterSpacing: 1 },

  issueRow: { width: '100%', alignItems: 'flex-end', marginTop: 12 },
  issueButton: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.background, minWidth: 44, minHeight: 44, justifyContent: 'center', alignItems: 'center' },
  issueButtonText: { color: colors.status.error, fontSize: typography.fontSize.xs, fontFamily: typography.fontFamily.semiBold },
  
  controlsWrapper: { paddingHorizontal: spacing.xl, paddingBottom: spacing.lg, backgroundColor: colors.background },
  controlsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginTop: spacing.md },
  iconBtn: { width: 48, height: 48, backgroundColor: colors.card, borderRadius: radius.sm, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  pickBtn: { flex: 1, height: 60, backgroundColor: colors.primary, borderRadius: radius.sm, justifyContent: 'center', alignItems: 'center', marginHorizontal: spacing.md, flexDirection: 'row' },
  pickBtnActive: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.primary },
  pickBtnText: { color: colors.background, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold, letterSpacing: 1 },
  
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', padding: spacing.xl },
  modalContent: { backgroundColor: colors.card, borderRadius: radius.card, padding: spacing.xl },
  modalTitle: { color: colors.text.primary, fontSize: typography.fontSize.lg, fontFamily: typography.fontFamily.bold, marginBottom: spacing.xs },
  modalSubtitle: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular, marginBottom: spacing.lg },
  modalOption: { paddingVertical: spacing.md, borderBottomWidth: 1, borderColor: colors.border },
  modalOptionText: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold },
  modalCancel: { marginTop: spacing.xl, alignItems: 'center', paddingVertical: spacing.sm },
  modalCancelText: { color: colors.text.secondary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.bold, letterSpacing: 1 },
});
