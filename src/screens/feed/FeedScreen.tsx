import React, { useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { PingCard } from '../../components/feed/PingCard';
import { EmptyFeed } from '../../components/feed/EmptyFeed';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { usePingStore } from '../../store/pingStore';
import { PingFeedItem, PingResponse } from '../../types/models';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export function FeedScreen() {
  const { feedPings, isLoading, isRefreshing, fetchFeed, respondToPing } = usePingStore();

  useEffect(() => {
    fetchFeed();
  }, []);

  const handleRespond = useCallback((pingId: string, response: PingResponse) => {
    respondToPing(pingId, response);
  }, []);

  if (isLoading) return <LoadingSpinner fullScreen />;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Feed</Text>
        <Ionicons name="notifications-outline" size={24} color={colors.textMuted} />
      </View>

      <FlatList<PingFeedItem>
        data={feedPings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PingCard ping={item} onRespond={handleRespond} />
        )}
        ListEmptyComponent={<EmptyFeed />}
        contentContainerStyle={feedPings.length === 0 ? styles.emptyContent : styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => fetchFeed(true)}
            tintColor={colors.accent}
            colors={[colors.accent]}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: { fontSize: 24, fontWeight: '800', color: colors.textPrimary },
  listContent: { paddingTop: spacing.md, paddingBottom: spacing['3xl'] },
  emptyContent: { flex: 1 },
});
