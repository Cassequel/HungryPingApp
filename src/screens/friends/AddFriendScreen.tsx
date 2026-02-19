import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from '../../components/ui/Avatar';
import { useFriendStore } from '../../store/friendStore';
import { SearchUser } from '../../types/models';
import { colors } from '../../theme/colors';
import { radius, spacing } from '../../theme/spacing';

const STATUS_CONFIG = {
  none: { label: 'Add Friend', color: colors.accent, bg: colors.accentSoft, disabled: false },
  pending_sent: { label: 'Requested', color: colors.textDim, bg: colors.card, disabled: true },
  pending_received: { label: 'Accept', color: colors.green, bg: colors.greenSoft, disabled: false },
  accepted: { label: 'Friends ✓', color: colors.textDim, bg: colors.card, disabled: true },
};

export function AddFriendScreen() {
  const [query, setQuery] = useState('');
  const { searchResults, isSearching, searchUsers, sendFriendRequest } = useFriendStore();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => { searchUsers(query); }, 500);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [query]);

  const handleAction = async (user: SearchUser) => {
    if (user.friendshipStatus !== 'none' && user.friendshipStatus !== 'pending_received') return;
    setLoadingId(user.id);
    await sendFriendRequest(user.id);
    setLoadingId(null);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.searchRow}>
        <Ionicons name="search" size={16} color={colors.textMuted} style={{ marginRight: 8 }} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search by username or name..."
          placeholderTextColor={colors.textDim}
          style={styles.searchInput}
          autoFocus
          autoCapitalize="none"
          selectionColor={colors.accent}
        />
        {isSearching && <ActivityIndicator color={colors.accent} size="small" />}
        {query && !isSearching && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons name="close-circle" size={16} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {query.length < 2 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🔍</Text>
          <Text style={styles.emptyText}>Type at least 2 characters to search</Text>
        </View>
      )}

      <FlatList<SearchUser>
        data={searchResults}
        keyExtractor={(u) => u.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const cfg = STATUS_CONFIG[item.friendshipStatus];
          return (
            <View style={styles.row}>
              <Avatar name={item.displayName} size={44} />
              <View style={styles.nameCol}>
                <Text style={styles.name}>{item.displayName}</Text>
                <Text style={styles.username}>@{item.username}</Text>
              </View>
              <TouchableOpacity
                style={[styles.actionBtn, { backgroundColor: cfg.bg }]}
                onPress={() => handleAction(item)}
                disabled={cfg.disabled || loadingId === item.id}
                activeOpacity={0.7}
              >
                {loadingId === item.id ? (
                  <ActivityIndicator color={cfg.color} size="small" />
                ) : (
                  <Text style={[styles.actionText, { color: cfg.color }]}>{cfg.label}</Text>
                )}
              </TouchableOpacity>
            </View>
          );
        }}
        ListEmptyComponent={
          query.length >= 2 && !isSearching ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>😕</Text>
              <Text style={styles.emptyText}>No users found for "{query}"</Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    height: 48,
    margin: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontSize: 15 },
  list: { paddingHorizontal: spacing.lg },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  nameCol: { flex: 1, marginLeft: spacing.md },
  name: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  username: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  actionBtn: {
    paddingVertical: 8,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    minWidth: 88,
    alignItems: 'center',
  },
  actionText: { fontSize: 13, fontWeight: '700' },
  emptyState: { alignItems: 'center', paddingTop: spacing['3xl'] },
  emptyEmoji: { fontSize: 40, marginBottom: spacing.md },
  emptyText: { fontSize: 14, color: colors.textMuted, textAlign: 'center' },
});
