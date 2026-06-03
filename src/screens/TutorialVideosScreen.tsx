import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../components';
import { colors, radius, spacing, typography } from '../theme';

const MOCK_VIDEOS = [
  { id: '1', title: 'How to pick items fast', duration: '3:45', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: '2', title: 'Handling frozen items', duration: '2:30', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
  { id: '3', title: 'Verifying cold bags correctly', duration: '1:15', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
];

export const TutorialVideosScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <Header title="Tutorial Videos" showBack={true} />
      <FlatList
        data={MOCK_VIDEOS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => Linking.openURL(item.url).catch(() => {})}
          >
            <View style={styles.thumbnailContainer}>
              <Ionicons name="play-circle" size={48} color={colors.primary} style={styles.playIcon} />
            </View>
            <View style={styles.infoContainer}>
              <Text style={styles.videoTitle}>{item.title}</Text>
              <Text style={styles.videoDuration}>{item.duration}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing.lg },
  card: { backgroundColor: colors.card, borderRadius: radius.card, marginBottom: spacing.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.border },
  thumbnailContainer: { height: 160, backgroundColor: '#1A1A1A', justifyContent: 'center', alignItems: 'center' },
  playIcon: { opacity: 0.8 },
  infoContainer: { padding: spacing.md },
  videoTitle: { color: colors.text.primary, fontSize: typography.fontSize.md, fontFamily: typography.fontFamily.semiBold, marginBottom: 4 },
  videoDuration: { color: colors.text.secondary, fontSize: typography.fontSize.sm, fontFamily: typography.fontFamily.regular },
});
